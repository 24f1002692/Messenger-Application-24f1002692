// import pg from "pg";
// import { config } from "../config.js";

// let pool;

// export function getPool(){
//     if(!pool){
//         if(!config.databaseUrl){
//             throw new Error('DATABASE_URL is not set');
//         }

//         // create a pool if database url exists but no pool
//         pool = new pg.Pool({
//             connectionString: config.databaseUrl,
//             ssl: config.databaseSsl ? { rejectUnauthorized : false } : undefined,
//             connectionTimeoutMillis: 5000
//         });
//     }
//     return pool;
// }

// export async function closePool() {
//     if (pool) {
//         await pool.end();
//         pool = undefined;
//     }
// }


// pg setup is replaced by prisma in prisma-setup and pg is uninstalled