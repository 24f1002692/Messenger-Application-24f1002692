// temporary copy of backend just for tests, 
// and it's separate from src/server.js.

// Listening on port 0 lets the operating system pick a free port,
// so tests never clash with a running dev server.

import http from "node:http";
import { createApp } from "../../src/app.js";
import { disconnectMyPrismaClient } from "../../src/lib/prisma.js";

export async function startServerForTesting() {
    const server = http.createServer(createApp());
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const { port } = server.address();
    const testingBaseUrl = `http://127.0.0.1:${port}`;

    async function request(method, path, { body, headers = {} } = {}){
        const res = await fetch(testingBaseUrl+path, {
            method,
            headers: {
                ...headers,
                ...(body !== undefined && { "content-Type": "application/json" }),
            },
            body: typeof body === "string" ? body : body && JSON.stringify(body),
        });

        return {
            status: res.status,
            body: await res.json()
        };
    }

    async function close() {
        server.closeAllConnections();
        await new Promise((resolve) => server.close(resolve));
        await disconnectMyPrismaClient();
    }

    return { request, close };
}