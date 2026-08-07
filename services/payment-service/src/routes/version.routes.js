import { Router } from "express";

const router = Router();

router.get("/version", (req, res) => {
    res.json({
        service: "payment-service",
        version: "1.0.0",
    });
});

export default router;