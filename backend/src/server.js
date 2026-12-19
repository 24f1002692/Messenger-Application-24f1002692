import http from "node:http";
import { createApp } from "./app.js";
import { config, assertAuthConfig } from "./config.js";
import { disconnectMyPrismaClient } from "./lib/prisma.js";
import { startKeepAlive } from "./cron/keepAlive.js";

assertAuthConfig();
const server = http.createServer(createApp());

server.listen(config.port, "0.0.0.0", () => {
    console.log(`Backend listening on port ${config.port}`);
    startKeepAlive();
});

const shutdown = () => {
    server.close(async() => {
        await disconnectMyPrismaClient();
        process.exit(0);
    });
};

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);