import { Router } from "express";
import { getMyPrismaClient } from "../lib/prisma.js";

const router = Router();

// Is the server alive? Used by Render, CI and the keep-alive ping.
router.get("/", (req, res) => {
    res.json({
        ok: true,
        uptime: process.uptime()
    });
});

// Can the server reach the database ?
router.get("/db", async(req, res) => {
    try {
        // SELECT 1 is the cheapest possible SQL query for connection test.
        // It reads no table, and it just returns the number 1 if pg can hit database and ran query.
        await getMyPrismaClient().$queryRaw`SELECT 1`;
        res.json({ ok: true });
    }catch(err){
        console.error("DB health check failed : ", err.message);
        res.status(503).json({
            ok: false,
            error: "Database Unavailable"
        });
    }
});

export default router;