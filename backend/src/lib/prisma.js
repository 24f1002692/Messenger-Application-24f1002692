import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from '../generated/prisma/client.ts';
import { config } from '../config.js';

let client;

export function getMyPrismaClient(){
    if(!client){
        if(!config.databaseUrl){
            throw new Error('DATABASE_URL is not set');
        }

        const adapter = new PrismaPg({
            connectionString: config.databaseUrl,
            ssl: config.databaseSsl ? { rejectUnauthorized: false } : undefined,
            connectionTimeoutMillis: 5000,
        });

        client = new PrismaClient({ adapter });
    }

    return client;
}

export async function disconnectMyPrismaClient() {
    if (client) {
        await client.$disconnect();
        client = undefined;
    }
}