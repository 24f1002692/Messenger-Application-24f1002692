// Node loads this before every test file.
// It points the app at the test database, so tests never touch dev data.

import "dotenv/config.js";

Object.assign(process.env, {
    NODE_ENV: "test",
    DATABASE_URL: process.env.TEST_DATABASE_URL,
    DATABASE_SSL: "false",
    CORS_ORIGIN: "http://localhost:5173"
});