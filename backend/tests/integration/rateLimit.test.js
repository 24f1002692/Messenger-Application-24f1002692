import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';

process.env.RATE_LIMIT_SIGNIN_MAX = '3';   // for testing limit is reduced
process.env.RATE_LIMIT_SIGNUP_MAX = '4';
const { startServerForTesting, resetDb, validUser } = await import("../helpers/server.js");

describe("signup and signin rate limit", () => {
    let app;
    const signin = (password, headers) => {
        return app.request("POST", "/api/auth/signin", {
            body: {
                identifier: validUser.email,
                password
            },
            headers
        });
    };

    before(async() => {
        app = await startServerForTesting();
        await resetDb();
        await app.request("POST", "/api/auth/signup", {
            body: validUser
        });
    });

    after(async() => {
        await resetDb();
        await app.close();
    });

    it("blocks after 3 failed attempts, and successful signins do not count", async() => {
        for (let i = 0; i < 5; i++) {
            assert.equal((await signin(validUser.password)).status, 200);
        }

        for (let i = 0; i < 3; i++) {
            assert.equal((await signin('wrong-pass1')).status, 401);
        }

        const blocked = await signin("wrong-pass1");
        assert.equal(blocked.status, 429);
        assert.equal(blocked.body.error, 'Too many signin attempts, try again later');
    });

    it('cannot be bypassed with a fake X-Forwarded-For header', async () => {
        assert.equal((await signin('wrong-pass1', { 'X-Forwarded-For': '1.2.3.4' })).status, 429);
    });

    it('limits signup requests too, counting failed ones', async () => {
        assert.equal((await app.request('POST', '/api/auth/signup', { body: {} })).status, 400);
        assert.equal((await app.request('POST', '/api/auth/signup', { body: { ...validUser } })).status, 409);
        assert.equal((await app.request('POST', '/api/auth/signup', { body: {} })).status, 400);   // 4th: still allowed
        const blocked = await app.request('POST', '/api/auth/signup', { body: {} });               // 5th: over the limit
        assert.equal(blocked.status, 429);
        assert.equal(blocked.body.error, 'Too many signup attempts, try again later');
    });

    it("blocks password guessing on account deletion", async() => {
        const { createSession } = await import("../../src/models/session.js");
        const { signToken, COOKIE_NAME } = await import('../../src/lib/token.js');
        const { getMyPrismaClient } = await import('../../src/lib/prisma.js');

        const user = await getMyPrismaClient().user.findUnique({
            where: {
                email: validUser.email
            }
        });

        const cookie = `${COOKIE_NAME}=${signToken(user, await createSession(user.id))}`;
        const remove = (password) => app.request('DELETE', '/api/auth/me', { body: { password }, cookie });

        for (let i = 0; i < 3; i++) {
            assert.equal((await remove('wrong-pass1')).status, 403);
        }
        assert.equal((await remove(validUser.password)).status, 429);   // even the right one has to wait
    });
})