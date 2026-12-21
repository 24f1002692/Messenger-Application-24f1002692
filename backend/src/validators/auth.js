import { z } from "zod";
import { normalizePhone } from "../lib/phone.js";

const username = z.string().trim().toLowerCase()
    .min(3, "username must be atleast 3 characters")
    .max(20, "username must be atmost 20 characters")
    .regex(/^[a-z][a-z0-9_]*$/, "username must start with a letter, and only use letters, numbers & underscores");

const email = z.string().trim().toLowerCase()
    .max(254, 'Email is too long')
    .pipe(z.email('Invalid email address'));

// turns "98765 43210" into "+919876543210", or fails with a clear message
const phone = z.string().trim().transform((value, ctx) => {
    const normalized = normalizePhone(value);
    if(!normalized){
        ctx.addIssue({
            code: "custom",
            message: "Invalid Phone Number"
        });
        return z.NEVER;
    }
    return normalized;
});

const password = z.string()
    .min(8, "password must be atleast 8 characters")
    .refine((v) => Buffer.byteLength(v, "utf8") <= 72, "password is too long")
    .regex(/[A-Za-z]/, "password must contain atleast one letter")
    .regex(/[0-9]/, "password must contain atleast one number");

// strictObject: unknown fields are rejected instead of silently ignored
export const signupSchema = z.strictObject({ username, email, phone, password });

const currentPassword = z.string().min(1, 'Password is required').max(128);

export const signinSchema = z.strictObject({
    identifier: z.string().trim().min(1, 'Email or phone is required').max(254)
        .refine((v) => !v.includes('\0'), 'Invalid characters'),
    password: currentPassword
});

// PATCH /api/auth/me: only the username can be changed for now
export const updateProfileSchema = z.strictObject({ username });

// DELETE /api/auth/me: the password proves it is really the owner
export const deleteAccountSchema = z.strictObject({
    password: currentPassword
});