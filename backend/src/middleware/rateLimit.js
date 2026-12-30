import { rateLimit } from "express-rate-limit";
import { config } from "../config.js";

const common = {
    standardHeaders: "draft-7",
    legacyHeaders: false
};

// Counts only FAILED signins (status 400 and up), per IP address.
// A normal user who types the right password is never blocked, but someone guessing passwords is stopped after a few tries.
export const signinLimiter = rateLimit({
    ...common,
    windowMs: config.rateLimit.windowMs,
    limit: config.rateLimit.signinMax,
    skipSuccessfulRequests: true,
    message: {
        error: "Too many signin attempts, try again later"
    }
});

// Counts only FAILED account deletions (wrong password), per IP. Without this, someone holding
// a signed-in browser could keep guessing the password here.
export const deleteAccountLimiter = rateLimit({
    ...common,
    windowMs: config.rateLimit.windowMs,
    limit: config.rateLimit.signinMax,
    skipSuccessfulRequests: true,
    message: {
        error: "Too many wrong passwords, try again later"
    }
});

// Counts EVERY signup request per IP (also the ones that fail with 400 or 409).
// Each signup costs a bcrypt hash (CPU), and the 409 answers reveal which usernames/emails exist,
// so both bulk fake accounts and enumeration are slowed down.
export const signupLimiter = rateLimit({
    ...common,
    windowMs: config.rateLimit.signupWindowMs,
    limit: config.rateLimit.signupMax,
    message: {
        error: "Too many signup attempts, try again later"
    }
});