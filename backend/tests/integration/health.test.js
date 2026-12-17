import { describe, it, before, after } from "node:test";
import assert from "node:assert";

import { startServerForTesting } from "../helpers/server.js";

describe("health endpoints", () => {
    let app;
    before(async() => {
        app = await startServerForTesting();   // app get the request and close method
    });
    after(async() => {
        await app.close();
    });

    it("GET /api/health returns ok and the uptime", async() => {
        const res = await app.request("GET", "/api/health");
        assert.equal(res.status, 200);
        assert.equal(res.body.ok, true);
        assert.equal(typeof res.body.uptime, "number");
    });

    it('GET /api/health/db confirms the test database is reachable', async () => {
        const res = await app.request('GET', '/api/health/db');
        assert.equal(res.status, 200);
        assert.deepEqual(res.body, { ok: true });
    });

    it('returns 404 JSON for an unknown route', async () => {
        const res = await app.request('GET', '/api/nope');
        assert.equal(res.status, 404);
        assert.equal(res.body.error, 'Not found');
    });

    it('returns 400 JSON for a broken JSON body', async () => {
        const res = await app.request('POST', '/api/health', { body: '{' });
        assert.equal(res.status, 400);
    });
});