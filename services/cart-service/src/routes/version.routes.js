import { Router } from "express";

import ApiResponse from "../utils/apiResponse.js";

const router = Router();

router.get("/health", (req, res) => {
    return ApiResponse.success(
        res,
        200,
        "Cart Service is healthy."
    );
});

router.get("/ready", (req, res) => {
    return ApiResponse.success(
        res,
        200,
        "Cart Service is ready."
    );
});

router.get("/version", (req, res) => {
    return ApiResponse.success(
        res,
        200,
        "Cart Service version retrieved successfully.",
        {
            service: "cart-service",
            version: "1.0.0",
        }
    );
});

export default router;