import http from "node:http";
import { createApp } from "./app.js";
import { config } from "./config.js";
import { closePool } from "./lib/db.js";
import { startKeepAlive } from "./cron/keepAlive.js";

const server = http.createServer(createApp());

server.listen(config.port, "0.0.0.0", () => {
    console.log(`Backend listening on port ${config.port}`);
    startKeepAlive();
});

const shutdown = () => {
    server.close(async() => {
        await closePool();
        process.exit(0);
    });
};

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);