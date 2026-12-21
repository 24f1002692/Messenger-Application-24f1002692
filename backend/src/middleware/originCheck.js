import { config } from "../config.js";
const SAFE_METHODS = new Set([
    "GET", "HEAD", "OPTIONS"
]);

// Browsers always send an Origin header on cross-site requests. If a request that CHANGES something (POST, PATCH, DELETE) comes from a website we don't know, refuse it. 
// This stops another site from making the user's browser send their login cookie to our API (CSRF).
// Requests with no Origin header (curl, Postman, server to server) are not browser cross-site requests, so they pass.

export function requireTrustedOrigin(req, res, next) {
    if(SAFE_METHODS.has(req.method)) {
        return next();
    }

    const origin = req.headers.origin;
    if(origin && !config.corsOrigins.includes(origin)){
        return res.status(403).json({
            error: "Origin not allowed"
        });
    }
    next();
}