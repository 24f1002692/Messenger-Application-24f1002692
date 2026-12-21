import { describe, it, before, beforeEach, after } from 'node:test';
import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';
import { startServerForTesting, resetDb, validUser } from '../helpers/server.js';
import { getMyPrismaClient } from '../../src/lib/prisma.js';

describe("sesisons: /api/auth/me and /api/auth/signout", () => {
    let app;
    const me = (cookie) => {
        return app.request("GET", "/api/auth/me", {
            cookie 
        }
    )};
    const signout = (cookie) => {
        return app.request("POST", "/api/auth/signout", {
            cookie
        }
    )};

    const sessionCount = () => getMyPrismaClient().session.count();

    before(async () => { app = await startServerForTesting(); });
    beforeEach(resetDb);
    after(async () => { await resetDb(); await app.close(); });

    it("runs the whole flow: signup, signin, me, signout, me again", async() => {
        assert.equal((
            await app.request("POST", "/api/auth/signup", {
                body: validUser
            })
        ).status, 201);

        const signin = await app.request("POST", "/api/auth/signin", {
            body: {
                identifier: validUser.email,
                password: validUser.password
            }
        });

        assert.equal(signin.status, 200);
        assert.equal((await me(signin.cookie)).body.user.username, 'jigyasa');
        assert.equal((await signout(signin.cookie)).status, 200);
        assert.equal((await me(signin.cookie)).status, 401);   
    });

    it("rejects /api/auth/me without a cookie", async() => {
        assert.equal((
            await me()
        ).status, 401);
    });

    it("rejects a made-up token", async() => {
        assert.equal((
            await me("messenger_access_token=junk")
        ).status, 401);
    });

    it("rejects a token signed with a different secret",async() => {
        const { user } = await app.createSignedInUser();
        const forged_token = jwt.sign({
            username: user.username
        }, "x".repeat(40), {
            algorithm: 'HS256',
            subject: user.id, jwtid: crypto.randomUUID(),
            issuer: 'messenger-app',
        });
        assert.equal((await me(`messenger_access_token=${forged_token}`)).status, 401);
    });

    it('creates a session on signin and deletes it on signout', async () => {
        const { cookie } = await app.createSignedInUser();
        assert.equal(await sessionCount(), 1);
        const res = await signout(cookie);
        assert.match(res.setCookie, /messenger_access_token=;/);   // cookie cleared
        assert.equal(await sessionCount(), 0);
    });

    it('keeps other devices signed in after one signs out', async () => {
        const phone = await app.createSignedInUser();
        const laptop = await app.createSignedInUser();
        await signout(laptop.cookie);
        assert.equal((await me(laptop.cookie)).status, 401);
        assert.equal((await me(phone.cookie)).status, 200);
    });

    it("rejects a session that has expired in the database", async() => {
        const { cookie } = await app.createSignedInUser();
        await getMyPrismaClient().session.updateMany({
            data: {
                expiresAt: new Date(Date.now() - 1000 )
            }
        });
        assert.equal((await me(cookie)).status, 401);
    });

    it('rejects the cookie of a deleted user', async () => {
        const { cookie } = await app.createSignedInUser();
        await resetDb();
        assert.equal((await me(cookie)).status, 401);
    });

    it('lets signout succeed with no cookie or a bad one', async () => {
        assert.equal((await signout()).status, 200);
        assert.equal((await signout('messenger_access_token=junk')).status, 200);
    });
});