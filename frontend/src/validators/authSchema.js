import { z } from "zod";
import { parsePhoneNumberFromString } from "libphonenumber-js";

const DEFAULT_PHONE_COUNTRY = "IN";

const username = z.string().trim().toLowerCase()
    .min(1, "username is required")
    .min(3, "use atleast 3 characters")
    .max(20, "use atmost 20 characters")
    .regex(/^[a-z]/, "must start with a letter")
    .regex(/^[a-z0-9_]*$/, "only letters, numbers and _");

const email = z.string().trim().toLowerCase()
    .min(1, "email is required")
    .max(254, "email is too long")
    .pipe(z.email("enter a valid email address"));

const phone = z.string().trim().transform((value, ctx) => {
    if(!value){
        ctx.addIssue({
            code: "custom",
            message: "phone number is required"
        });
        return z.NEVER;
    }

    const parsed = parsePhoneNumberFromString(value, { 
        defaultCountry: DEFAULT_PHONE_COUNTRY,
        extract: false
    });

    if (!parsed?.isValid()) {
        ctx.addIssue({ code: "custom", message: "Enter a valid phone number" });
        return z.NEVER;
    }
    return parsed.number;
});

// bcrypt only uses the first 72 bytes, so the backend rejects longer passwords
const password = z.string()
    .min(1, "Password is required")
    .min(8, "Use at least 8 characters")
    .refine((v) => new TextEncoder().encode(v).length <= 72, "Password is too long")
    .regex(/[A-Za-z]/, "Add at least one letter")
    .regex(/[0-9]/, "Add at least one number");

export const signupSchema = z.object({
    username, email, phone, password
}).superRefine((data, ctx) => {
    const pass = data.password.toLocaleLowerCase();
    const checks = [
        [data.username, "your username"],
        [data.email.split("@")[0], "your email name"],
        [data.phone.slice(-10), "your phone number"]
    ];

    const found = checks.find(([value]) => value.length >= 3 && pass.includes(value));
    if(found){
        ctx.addIssue({
            code: "custom",
            path: ["password"],
            message: `password must not contain ${found[1]}`
        });
    }
});

export const signinSchema = z.object({
    identifier: z.string().trim()
        .min(1, "email or phone is required")
        .max(254, "email is invalid or very long"),

    password: z.string()
        .min(1, "password is required")
        .max(128, "password is too long")
});