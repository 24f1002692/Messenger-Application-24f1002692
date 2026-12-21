// Node loads this before every test file.
// It points the app at the test database, so tests never touch dev data.

import "dotenv/config.js";

Object.assign(process.env, {
    NODE_ENV: "test",
    DATABASE_URL: process.env.TEST_DATABASE_URL,
    DATABASE_SSL: "false",
    CORS_ORIGIN: "http://localhost:5173",
    JWT_SECRET: 'test-secret-that-is-at-least-32-characters-long',
    AUTH_TOKEN_TTL_DAYS: "7",
    BCRYPT_ROUNDS: "4",
    DEFAULT_PHONE_COUNTRY: 'IN',
    COOKIE_SECURE: 'false',
    COOKIE_SAMESITE: 'lax',
    TRUST_PROXY: "0",
    RATE_LIMIT_SIGNIN_MAX: "1000",   // high, so normal tests never hit it (rateLimit.test.js sets its own)
    RATE_LIMIT_SIGNUP_MAX: '1000'
});