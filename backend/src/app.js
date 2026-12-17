import express from "express";
import cors from "cors";
import { config } from "./config.js";
import { errorHandler } from "./middleware/errorHandler.js";
import healthRoutes from "./routes/health.js";

export function createApp(){
    const app = express();
    app.use(cors({
        origin: config.corsOrigins,
        credentials: true
    }));
    app.use(express.json({ limit: "10kb" }));

    // ------------ Routes ------------------
    app.use("/api/health", healthRoutes);

    // --------- not found routes and errorhandler --------------
    app.use((req, res) => {
        res.status(404).json({
            error: "Not found"
        });
    });

    app.use(errorHandler);

    return app;
}