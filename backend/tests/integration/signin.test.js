import { describe, it, before, after } from "node:test";
import assert from "node:assert";
import { startServerForTesting, resetDb, validUser } from "../helpers/server.js";

describe("POST /api/auth/signin", () => {
    let app;
    const signin = (identifier, password = validUser.password) => {
        return app.request("POST", "/api/auth/signin", {
            body: {
                identifier, password
            }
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

    for(const identifer of ["jigyasa@gmail.com", "JIGYASA@GMAIL.COM", "9876543210", "+91 98765-43210"]) {
        it(`signing in with ${identifer}`, async() => {
            const res = await signin(identifer);
            assert.equal(res.status, 200);
            assert.equal(res.body.user.username, 'jigyasa');
            assert.equal(res.body.user.passwordHash, undefined);
            assert.match(res.setCookie, /^messenger_access_token=.+HttpOnly/);
        });
    }

    it("does not sign in with the username", async() => {
        assert.equal((await signin('jigyasa')).status, 401);
    });

    it("gives the same answer for a wrong password and an unknown user", async() => {
        const wrongPassword = await signin("jigyasa@gmail.com", "wrong-pass1");
        const unknownUser = await signin('nobody@gmail.com');
        assert.equal(wrongPassword.status, 401);
        assert.equal(unknownUser.status, 401);
        assert.deepEqual(wrongPassword.body, unknownUser.body);    // Invalid credentials
        assert.equal(wrongPassword.setCookie, null);
    });

    it("returns 400 when the password is missing", async() => {
        const res = await app.request('POST', '/api/auth/signin', { body: { identifier: 'jigyasa@gmail.com' } });
        assert.equal(res.status, 400);
    })
})