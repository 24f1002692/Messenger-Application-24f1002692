// This is what npm test runs. 
// It refuses to start unless the database name contains test, 
// which protects dev database once later tests start deleting rows.
// --test-concurrency=1 runs files one after another, because they will share one test database.

import "dotenv/config.js";
import { spawnSync } from "node:child_process";

const url = process.env.TEST_DATABASE_URL;

if(!url || !new URL(url).pathname.includes("test")){
    console.error("Set Test Database URL to a separate database whose name contain test");
    process.exit(1);
}

const migrate = spawnSync("npx", ["prisma", "migrate", "deploy"], {
    stdio: 'inherit',
    shell: true,
    env: { ...process.env, DATABASE_URL: url },
});

if (migrate.status !== 0) {
    console.error('Could not apply migrations to the test database.');
    process.exit(migrate.status ?? 1);
}

const result = spawnSync(
    process.execPath,
    ["--import", "./tests/setup.js", "--test", "--test-concurrency=1", "tests/**/*.test.js"],
    { stdio: "inherit" }
);

process.exit(result.status ?? 1);