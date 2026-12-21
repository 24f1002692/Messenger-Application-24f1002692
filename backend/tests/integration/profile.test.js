import { describe, it, before, beforeEach, after } from 'node:test';
import assert from 'node:assert/strict';
import { startServerForTesting, resetDb, validUser } from '../helpers/server.js';
import { getMyPrismaClient } from '../../src/lib/prisma.js';

const otherUser = { username: 'ravi', email: 'ravi@gmail.com', phone: '9000000001', password: 'ravipass123' };

describe("PATCH /api/auth/me (change username)", () => {
    let app;
    const rename = (username, cookie) => {
        return app.request('PATCH', '/api/auth/me', { 
            body: { username }, cookie 
        }
    )};

    const me = (cookie) => app.request('GET', '/api/auth/me', { cookie });

    before(async () => { app = await startServerForTesting(); });
    beforeEach(resetDb);
    after(async () => { await resetDb(); await app.close(); });

    it('changes the username and returns the updated user', async () => {
        const { cookie } = await app.createSignedInUser();
        const res = await rename('jigyasa_new', cookie);
        assert.equal(res.status, 200);
        assert.equal(res.body.user.username, 'jigyasa_new');
        assert.equal(res.body.user.passwordHash, undefined);
    });

    it('/me shows the new username afterwards', async () => {
        const { cookie } = await app.createSignedInUser();
        await rename('jigyasa_new', cookie);
        assert.equal((await me(cookie)).body.user.username, 'jigyasa_new');
    });

    it('stores the username in lowercase', async () => {
        const { cookie } = await app.createSignedInUser();
        assert.equal((await rename('jigyasa_NEW', cookie)).body.user.username, 'jigyasa_new');
    });

    it('accepts the username the user already has', async () => {
        const { cookie } = await app.createSignedInUser();
        assert.equal((await rename('jigyasa_friend', cookie)).status, 200);
    });

    it('returns 409 when the username belongs to someone else', async () => {
        await app.request('POST', '/api/auth/signup', { body: otherUser });
        const { cookie } = await app.createSignedInUser();
        const res = await rename('ravi', cookie);
        assert.equal(res.status, 409);
        assert.equal(res.body.field, 'username');
    });

    it('returns 400 for an invalid username', async () => {
        const { cookie } = await app.createSignedInUser();
        assert.equal((await rename('a!', cookie)).status, 400);
    });

    it('does not let email or phone change through this endpoint', async () => {
        const { cookie } = await app.createSignedInUser();
        const res = await app.request('PATCH', '/api/auth/me', {
            body: { username: 'jigyasa_new', email: 'jigyasa@gmail.com.com' },
            cookie,
        });
        assert.equal(res.status, 400);
        const row = await getMyPrismaClient().user.findUnique({ where: { username: 'jigyasa' } });
        assert.equal(row.email, validUser.email);   // nothing was changed
    });

    it('returns 401 without a cookie', async () => {
        assert.equal((await rename('jigyasa_new')).status, 401);
    });
});

describe('DELETE /api/auth/me (delete account)', () => {
    let app;
    const remove = (password, cookie) => {
        return app.request('DELETE', '/api/auth/me', { 
            body: { password }, cookie 
        }
    )};
    const userCount = () => getMyPrismaClient().user.count();
    const sessionCount = () => getMyPrismaClient().session.count();

    before(async () => { app = await startServerForTesting(); });
    beforeEach(resetDb);
    after(async () => { await resetDb(); await app.close(); });

    it('returns 403 for a wrong password and keeps the account', async () => {
        const { cookie } = await app.createSignedInUser();
        const res = await remove('wrongpass1', cookie);
        assert.equal(res.status, 403);
        assert.equal(await userCount(), 1);
        assert.equal((await app.request('GET', '/api/auth/me', { cookie })).status, 200);   // still signed in
    });

    it('returns 400 when the password is missing', async () => {
        const { cookie } = await app.createSignedInUser();
        const res = await app.request('DELETE', '/api/auth/me', { body: {}, cookie });
        assert.equal(res.status, 400);
        assert.equal(await userCount(), 1);
    });

    it('returns 401 without a cookie', async () => {
        await app.createSignedInUser();
        assert.equal((await remove(validUser.password)).status, 401);
        assert.equal(await userCount(), 1);
    });

    it('deletes the user and all their sessions with the right password', async () => {
        const { cookie } = await app.createSignedInUser();
        await app.request('POST', '/api/auth/signin', {   // a second device
            body: { identifier: validUser.email, password: validUser.password },
        });
        assert.equal(await sessionCount(), 2);

        const res = await remove(validUser.password, cookie);
        assert.equal(res.status, 200);
        assert.match(res.setCookie, /access_token=;/);   // cookie cleared
        assert.equal(await userCount(), 0);
        assert.equal(await sessionCount(), 0);
    });


    it('the old cookie stops working after deletion', async () => {
        const { cookie } = await app.createSignedInUser();
        await remove(validUser.password, cookie);
        assert.equal((await app.request('GET', '/api/auth/me', { cookie })).status, 401);
    });

    it('the deleted account can no longer sign in', async () => {
        const { cookie } = await app.createSignedInUser();
        await remove(validUser.password, cookie);
        const res = await app.request('POST', '/api/auth/signin', {
            body: { identifier: validUser.email, password: validUser.password },
        });
        assert.equal(res.status, 401);
    });

    it('does not touch other users', async () => {
        await app.request('POST', '/api/auth/signup', { body: otherUser });
        const other = await app.request('POST', '/api/auth/signin', {
            body: { identifier: otherUser.email, password: otherUser.password },
        });
        const { cookie } = await app.createSignedInUser();
        await remove(validUser.password, cookie);
        assert.equal(await userCount(), 1);
        assert.equal((await app.request('GET', '/api/auth/me', { cookie: other.cookie })).status, 200);
    });
});