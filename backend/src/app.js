import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { config } from "./config.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { requireTrustedOrigin } from "./middleware/originCheck.js";
import healthRoutes from "./routes/health.js";
import authRoutes from "./routes/auth.js";

export function createApp(){
    const app = express();
    app.set("trust proxy", config.trustProxy);
    app.use(cors({
        origin: config.corsOrigins,
        credentials: true
    }));
    app.use(express.json({ limit: "10kb" }));
    app.use(cookieParser());
    app.use(requireTrustedOrigin);

    // ------------ Routes ------------------
    app.use("/api/health", healthRoutes);
    app.use("/api/auth", authRoutes);

    // --------- not found routes and errorhandler --------------
    app.use((req, res) => {
        res.status(404).json({
            error: "Not found"
        });
    });

    app.use(errorHandler);

    return app;
}