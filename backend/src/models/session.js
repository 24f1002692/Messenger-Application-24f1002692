import { getMyPrismaClient } from "../lib/prisma.js";
import { config } from "../config.js";

export async function createSession(userId) {
    const expiresAt = new Date(Date.now() + config.tokenTtlDays*24*60*60*1000);
    const { id } = await getMyPrismaClient().session.create({
        data: { userId, expiresAt }
    });
    return id;
}

export async function isSessionActive(id, userId) {
    if(!id || !userId) return false;
    const row = await getMyPrismaClient().session.findFirst({
        where: {
            id, userId,
            expiresAt: { gt: new Date() }    // expiresAt is still in the future - new Date() > expiresAt still ? then session exists
        }
    });
    return row !== null;
}

export async function deleteSession(id) {
    if (!id) return;
    await getMyPrismaClient().session.deleteMany({ where: { id } });
}