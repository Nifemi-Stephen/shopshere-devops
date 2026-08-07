import { Router } from "express";
import prisma from "../config/prisma.js";

const router = Router();

router.get("/ready", async (req, res) => {
    try {
        await prisma.$queryRaw`SELECT 1`;

        res.status(200).json({
            success: true,
            message: "Payment Service is ready.",
        });
    } catch {
        res.status(503).json({
            success: false,
            message: "Database unavailable.",
        });
    }
});

export default router;