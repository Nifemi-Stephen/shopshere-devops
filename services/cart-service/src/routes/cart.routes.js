import { Router } from "express";

import cartController from "../controllers/cart.controller.js";

import validate from "../middlewares/validate.middleware.js";
import validateParam from "../middlewares/validateParam.middleware.js";

import { addItemSchema, updateQuantitySchema } from "../validations/cart.validation.js";

const router = Router();

router.get(
    "/:userId",
    validateParam("userId"),
    cartController.getCart
);

router.post(
    "/:userId/items",
    validateParam("userId"),
    validate(addItemSchema),
    cartController.addItem
);

router.patch(
    "/:userId/items/:productId",
    validateParam("userId", "productId"),
    validate(updateQuantitySchema),
    cartController.updateItemQuantity
);

router.delete(
    "/:userId/items/:productId",
    validateParam("userId", "productId"),
    cartController.removeItem
);

router.delete(
    "/:userId",
    validateParam("userId"),
    cartController.clearCart
);

router.get(
    "/:userId/checkout",
    validateParam("userId"),
    cartController.getCheckoutSummary
);

export default router;