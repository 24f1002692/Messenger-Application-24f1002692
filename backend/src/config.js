// Every environment variable is read in this one file, so the rest of the code never touches process.env.

import "dotenv/config.js";

export const config = {
    port: Number(process.env.PORT) || 3000,
    corsOrigins: (process.env.CORS_ORIGIN || "http://localhost:5173,http://localhost:8080").split(",").map((s) => s.trim()),
    databaseUrl: process.env.DATABASE_URL,
    databaseSsl: process.env.DATABASE_SSL === "true"
};