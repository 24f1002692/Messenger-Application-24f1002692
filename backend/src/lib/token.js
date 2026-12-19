import jwt from "jsonwebtoken";
import { config } from "../config.js";

export const COOKIE_NAME = "messenger_access_token";
const ISSUER = "messenger_app";

// The token carries the user's id (sub), the session id (jti) and the username.
// Never put the password hash, email or phone in it: a JWT is signed, not encrypted.
// so anyone holding it can read it.
export function signToken(user, sessionId) {
    return jwt.sign({
        username: user.username
    }, config.jwtSecret, {
        algorithm: "HS256",
        subject: user.id,
        jwtid: sessionId,
        issuer: ISSUER,
        expiresIn: `${config.tokenTtlDays}d`
    });
}

export function verifyToken(token){
    return jwt.verify(token, config.jwtSecret, {
        algorithms: ["HS256"],
        issuer: ISSUER
    });
}

const cookieBase = () => ({
    httpOnly: true,
    secure: config.cookieSecure,
    sameSite: config.cookieSameSite,
    path: "/"
});

export function setAuthCookie(res, token) {
    res.cookie(COOKIE_NAME, token, {
        ...cookieBase(),
        maxAge: config.tokenTtlDays * 24 * 60 * 60 * 1000,
    });
}

export function clearAuthCookie(res) {
    res.clearCookie(COOKIE_NAME, cookieBase());
}