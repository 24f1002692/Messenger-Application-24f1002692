// temporary copy of backend just for tests, 
// and it's separate from src/server.js.

// Listening on port 0 lets the operating system pick a free port,
// so tests never clash with a running dev server.

import http from "node:http";
import { createApp } from "../../src/app.js";
import { getMyPrismaClient, disconnectMyPrismaClient } from "../../src/lib/prisma.js";

export const validUser = {
    username: "jigyasa",
    email: "jigyasa@gmail.com",
    phone: "9876543210",
    password: "secret123"
}

export async function resetDb() {
    return await getMyPrismaClient().user.deleteMany();
}

export async function startServerForTesting() {
    const server = http.createServer(createApp());
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const { port } = server.address();
    const testingBaseUrl = `http://127.0.0.1:${port}`;

    async function request(method, path, { body, cookie, headers = {} } = {}){
        const res = await fetch(testingBaseUrl+path, {
            method,
            headers: {
                ...headers,
                ...(body !== undefined && { "content-Type": "application/json" }),
                ...(cookie && { Cookie: cookie })
            },
            body: typeof body === "string" ? body : body && JSON.stringify(body),
        });

        const setCookie = res.headers.get("set-cookie");
        return {
            status: res.status,
            body: await res.json(),
            setCookie,           // the whole Set-Cookie header
            cookie: setCookie?.split(';')[0],
        };
    }

    async function createSignedInUser(data = validUser) {
        await request("POST", "/api/auth/signup", {
            body: data
        });

        const res = await request("POST", "/api/auth/signin", {
            body: {
                identifier: data.email,
                password: data.password
            }
        });

        return {
            user: res.body.user,
            cookie: res.cookie
        }
    }

    async function close() {
        server.closeAllConnections();
        await new Promise((resolve) => server.close(resolve));
        await disconnectMyPrismaClient();
    }

    return { request, createSignedInUser, close };
}