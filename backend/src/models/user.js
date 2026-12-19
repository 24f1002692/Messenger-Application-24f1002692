import { use } from "react";
import { getMyPrismaClient } from "../lib/prisma.js";

export function toPublicUser(user){
    return {
        id: user.id,
        username: user.username,
        email: user.email,
        phone: user.phone,
        emailVerified: user.emailVerifiedAt !== null,
        phoneVerified: user.phoneVerifiedAt !== null,
        createdAt: user.createdAt,
    };
}

const withoutPassword = {
    passwordHash: true
};

export async function createUser({
    username, email, phone, passwordHash
}) {
    const user = await getMyPrismaClient().user.create({
        data: { username, email, phone, passwordHash},
        omit: withoutPassword    // create user and don't send me the hash password
    });
    return toPublicUser(user);
}

export async function findById(id) {
    const user = await getMyPrismaClient().user.findUnique({
        where: { id },
        omit: withoutPassword    // return me the user without its hashpassword in the object
    });
    return user ? toPublicUser(user) : null;
}

export async function updateUsername(id, username) {
    const user = await getMyPrismaClient().user.update({
        where: { id },
        data: { username },
        omit: withoutPassword
    });
    return toPublicUser(user);
}

// The password hash of one user (only for checking a password while account deletion, never send it to a client).
export async function getPasswordHash(id) {
    const row = await getMyPrismaClient().user.findUnique({ where: { id }, select: { passwordHash: true } });
    return row?.passwordHash ?? null;
}

// Deleting the user also deletes their sessions (ON DELETE CASCADE in the schema).
export async function deleteUser(id) {
    await getMyPrismaClient().user.deleteMany({ where: { id } });
}

export async function findForLogin({ email, phone }) {
    const conditions = [...(email ? [{ email }] : []), ...(phone ? [{ phone }] : [])];
    if(conditions.length === 0) return null;   // early return if email or phone is not provided
    return getMyPrismaClient().user.findFirst({
        where: { OR: conditions }
    });
}

// P2002 = Prisma's "unique constraint failed". Works out WHICH field was duplicated.
export function uniqueViolationField(err) {
    if (err?.code !== 'P2002') return null;
    const constraint = err.meta?.driverAdapterError?.cause?.constraint;
    const hints = [constraint?.index, ...(constraint?.fields ?? []), err.meta?.target]
        .flat().filter(Boolean).map(String);
    return ['username', 'email', 'phone'].find((field) =>
        hints.some((h) => h === field || h === `users_${field}_key`)) ?? null;
}