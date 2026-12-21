import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { startServerForTesting, resetDb, validUser } from '../helpers/server.js';

describe("request protection", () => {
    let app;
    before(async() => {
        app = await startServerForTesting();
        await resetDb();
    });
    after(async() => {
        await resetDb();
        await app.close();
    });

    it("blocks a signup that comes from an unknown website", async() => {
        const res = await app.request("POST", "/api/auth/signup", {
            body: validUser,
            headers: {
                Origin: "http://evil.com"
            }
        });
        assert.equal(res.status, 403);
    });

    it("allows a signup from a known website", async() => {
        const res = await app.request("POST", "/api/auth/signup", {
            body: validUser,
            headers: {
                Origin: "http://localhost:5173"
            }
        });
        assert.equal(res.status, 201);
    });

    it("blocks delete-account from an unknown website, even with a valid cookie", async() => {
        await resetDb();
        const { cookie } = await app.createSignedInUser(validUser);
        const res = await app.request("DELETE", "/api/auth/me", {
            body: {
                password: validUser.password
            },
            cookie,   // valid cookie
            headers: {
                Origin: "http://evil.com"
            }
        });

        assert.equal(res.status, 403);
        assert.equal((await app.request('GET', '/api/auth/me', { cookie })).status, 200);   // account is untouched
    });

    it('does not block reading (GET) from any origin', async () => {
        const res = await app.request('GET', '/api/health', { headers: { Origin: 'http://evil.com' } });
        assert.equal(res.status, 200);
    });

    it('rejects broken JSON', async () => {
        const res = await app.request('POST', '/api/auth/signin', { body: '{' });
        assert.equal(res.status, 400);
    });

    it('rejects a body over 10kb', async () => {
        const res = await app.request('POST', '/api/auth/signin', { body: { identifier: 'a'.repeat(11000) } });
        assert.equal(res.status, 413);
    });
})