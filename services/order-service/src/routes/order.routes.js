import { Router } from "express";

import orderController from "../controllers/order.controller.js";

import validate from "../middlewares/validate.middleware.js";
import validateUuid from "../middlewares/validateUuid.middleware.js";

import {
    createOrderSchema,
} from "../validations/order.validation.js";

const router = Router();

router.patch("/:id/test", (req, res) => {
    return res.json({
        id: req.params.id,
    });
});

router.patch("/test", (req, res) => {
    return res.json({
        success: true,
        message: "PATCH route works",
    });
});

router.post(
    "/",
    validate(createOrderSchema),
    orderController.createOrder
);

router.get("/", orderController.getOrders);

router.get(
    "/:id",
    validateUuid(),
    orderController.getOrder
);

router.delete(
    "/:id",
    validateUuid(),
    orderController.deleteOrder
);

// Order lifecycle
router.patch(
    "/:id/confirm",
    validateUuid(),
    orderController.confirmOrder
);

router.patch(
    "/:id/pay",
    validateUuid(),
    orderController.payOrder
);

router.patch(
    "/:id/refund",
    validateUuid(),
    orderController.refundOrder
);

router.patch(
    "/:id/ship",
    validateUuid(),
    orderController.shipOrder
);

router.patch(
    "/:id/deliver",
    validateUuid(),
    orderController.deliverOrder
);

router.patch(
    "/:id/cancel",
    validateUuid(),
    orderController.cancelOrder
);

export default router;