import { describe, it, before, after, beforeEach } from "node:test";
import assert from "node:assert";
import bcrypt from 'bcryptjs';
import { startServerForTesting, resetDb, validUser } from "../helpers/server.js";
import { getMyPrismaClient } from "../../src/lib/prisma.js";

describe("POST /api/auth/signup", () => {
    let app;
    const signup = (changes) => {
        return app.request("POST", "/api/auth/signup", { 
            body: { 
                ...validUser, ...changes 
            }
        });
    };

    before(async() => {
        app = await startServerForTesting();
    });
    beforeEach(resetDb);   // before each test described in signup, reset the database
    after(async() => {   // after all tests do this
        await resetDb();
        await app.close();
    });

    it("creates a user and returns it without the password", async() => {
        const res = await signup();
        assert.equal(res.status, 201);
        assert.equal(res.body.user.username, 'jigyasa');
        assert.equal(res.body.user.phone, '+919876543210');   // normalised
        assert.equal(res.body.user.password, undefined);
        assert.equal(res.body.user.passwordHash, undefined);
    });

    it("does not sign the user in", async() => {
        assert.equal((await signup()).setCookie, null);
    });

    it("stores a hash, not the password", async() => {
        await signup();
        const row = await getMyPrismaClient().user.findUnique({
            where: {
                username: "jigyasa"
            }
        });
        assert.notEqual(row.passwordHash, validUser.password);
        assert.ok(row.passwordHash.startsWith('$2'));   // bcrypt hashes start with $2
        assert.ok(await bcrypt.compare(validUser.password, row.passwordHash));        // and it IS this password's hash
        assert.ok(!Object.values(row).includes(validUser.password)); 
    });

    const other = {
        username: "shivam",
        email: "shivam@gmail.com",
        phone: "8971387799"
    };

    for(const field of ["username", "email", "phone"]){
        it(`returns 409 for a duplicate ${field}`, async() => {
            await signup();
            const res = await signup({ ...other, [field]: validUser[field] });
            assert.equal(res.status, 409);
            assert.equal(res.body.field, field);
        });
    }

    it("treats email as case-insensitive", async() => {
        await signup();    // jigyasa is already signed up on the app, so same email again gives 409
        const res = await signup({
            ...other, email: "JIGYASA@GMAIL.COM"
        });
        assert.equal(res.status, 409);
    });

    it("returns 400 with field erros for bad input", async() => {
        const res = await signup({
            email: "bad",
            password: "short"
        });
        assert.equal(res.status, 400);
        assert.ok(res.body.fieldErrors.email);
        assert.ok(res.body.fieldErrors.password);
    });

    it("rejects an unknown field", async() => {
        assert.equal((await signup({
            isAdmin: true
        })).status, 400);
    });

    it('returns 400 for an empty request', async () => {
        const res = await app.request('POST', '/api/auth/signup');
        assert.equal(res.status, 400);
    });
});