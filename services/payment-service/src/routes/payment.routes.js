import { Router } from "express";

import paymentController from "../controllers/payment.controller.js";

import validate from "../middlewares/validate.middleware.js";

import {
    createPaymentSchema,
    paymentIdSchema,
} from "../validations/payment.validation.js";

const router = Router();

router.post(
    "/payments",
    validate(createPaymentSchema),
    paymentController.create
);

router.get(
    "/payments",
    paymentController.getAll
);

router.get(
    "/payments/:id",
    validate(paymentIdSchema, "params"),
    paymentController.getOne
);

router.delete(
    "/payments/:id",
    validate(paymentIdSchema, "params"),
    paymentController.delete
);
router.patch(
    "/payments/:id/process",
    validate(paymentIdSchema, "params"),
    paymentController.process
);

router.patch(
    "/payments/:id/complete",
    validate(paymentIdSchema, "params"),
    paymentController.complete
);

router.patch(
    "/payments/:id/fail",
    validate(paymentIdSchema, "params"),
    paymentController.fail
);

router.patch(
    "/payments/:id/cancel",
    validate(paymentIdSchema, "params"),
    paymentController.cancel
);

router.patch(
    "/payments/:id/refund",
    validate(paymentIdSchema, "params"),
    paymentController.refund
);
export default router;