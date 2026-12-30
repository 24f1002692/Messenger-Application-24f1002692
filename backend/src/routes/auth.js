import { Router } from "express";
import { validateBody } from "../middleware/validate.js";
import { requireAuth } from "../middleware/requireAuth.js";
import { signupSchema, signinSchema, updateProfileSchema, deleteAccountSchema } from "../validators/auth.js";
import { 
    createUser, findForLogin, toPublicUser,
    updateUsername, getPasswordHash, deleteUser,
    uniqueViolationField 
} from "../models/user.js";
import { createSession, deleteSession } from '../models/session.js';
import { hashPassword, verifyPassword, burnPasswordCheck } from '../lib/password.js';
import { normalizePhone } from '../lib/phone.js';
import { signToken, verifyToken, setAuthCookie, clearAuthCookie, COOKIE_NAME } from '../lib/token.js';
import { signinLimiter, signupLimiter, deleteAccountLimiter } from "../middleware/rateLimit.js";

const router = Router();
const FIELD_LABELS = { 
    username: 'Username',
    email: 'Email',
    phone: 'Phone number' 
};

router.post("/signup", signupLimiter, validateBody(signupSchema), async(req, res) => {
    const { username, email, phone, password } = req.body;
    try{
        const passwordHash = await hashPassword(password);
        const user = await createUser({
            username,
            email, phone,
            passwordHash
        });
        res.status(201).json({
            user
        });
    }catch(err){
        const field = uniqueViolationField(err);
        if(field){
            return res.status(409).json({ 
                error: `${FIELD_LABELS[field]} is already in use`, field 
            });
        }
        throw err;
    }
});

router.post("/signin", signinLimiter, validateBody(signinSchema), async(req, res) => {
    const { identifier, password } = req.body;
    const isEmail = identifier.includes("@");
    const row = await findForLogin({
        email: isEmail ? identifier.toLowerCase() : null,
        phone: isEmail ? null : normalizePhone(identifier)
    });

    let valid = false;
    if(row) {
        valid = await verifyPassword(password, row.passwordHash);
    }else{
        await burnPasswordCheck(password);
    }

    // same message for "no such user" and "wrong password"
    if (!valid) {
        return res.status(401).json({ 
            error: 'Invalid credentials' 
        });
    }

    const user = toPublicUser(row);
    const sessionId = await createSession(user.id);
    setAuthCookie(res, signToken(user, sessionId));
    res.status(200).json({
        user
    });
});

router.post("/signout", async(req, res) => {
    const token = req.cookies?.[COOKIE_NAME];
    if(token){
        try{
            await deleteSession(verifyToken(token).jti);
        }catch{
            // invalid or expired token: nothing to delete
        }
    }
    clearAuthCookie(res);
    res.status(200).json({
        message: "Signed out"
    });
});

router.get('/me', requireAuth, (req, res) => {
    res.status(200).json({ user: req.user });
});

router.patch("/me", requireAuth, validateBody(updateProfileSchema), async(req, res) => {
    try{
        const user = await updateUsername(req.user.id, req.body.username);
        res.status(200).json({
            user
        });
    }catch(err){
        if (uniqueViolationField(err) === 'username') {
            return res.status(409).json({ error: 'Username is already in use', field: 'username' });
        }
        throw err;
    }
});

router.delete("/me", deleteAccountLimiter, requireAuth, validateBody(deleteAccountSchema), async(req, res) => {
    const hash = await getPasswordHash(req.user.id);
    const ok = hash != null && await verifyPassword(req.body.password, hash);
    if(!ok){
        // 403, not 401: the session is fine, only the confirmation password is wrong
        return res.status(403).json({ error: 'Incorrect password' });
    }
    await deleteUser(req.user.id);
    clearAuthCookie(res);
    res.status(200).json({
        message: "account deleted"
    });
});

export default router;
