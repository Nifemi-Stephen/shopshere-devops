import { Router } from "express";

import inventoryController from "../controllers/inventory.controller.js";
import validate from "../middlewares/validate.middleware.js";

import {
    createInventorySchema,
    updateInventorySchema,
    stockOperationSchema,
    productIdParamSchema,
} from "../validations/inventory.validation.js";

const router = Router();

// =========================
// CRUD Routes
// =========================

router.get("/", inventoryController.getAllInventory);

router.get(
    "/:productId",
    validate(productIdParamSchema, "params"),
    inventoryController.getInventoryByProductId
);

router.post(
    "/",
    validate(createInventorySchema),
    inventoryController.createInventory
);

router.put(
    "/:productId",
    validate(productIdParamSchema, "params"),
    validate(updateInventorySchema),
    inventoryController.updateInventory
);

router.delete(
    "/:productId",
    validate(productIdParamSchema, "params"),
    inventoryController.deleteInventory
);

// =========================
// Inventory Operations
// =========================

router.post(
    "/:productId/restock",
    validate(productIdParamSchema, "params"),
    validate(stockOperationSchema),
    inventoryController.restockInventory
);

router.post(
    "/:productId/reserve",
    validate(productIdParamSchema, "params"),
    validate(stockOperationSchema),
    inventoryController.reserveStock
);

router.post(
    "/:productId/release",
    validate(productIdParamSchema, "params"),
    validate(stockOperationSchema),
    inventoryController.releaseStock
);

router.post(
    "/:productId/deduct",
    validate(productIdParamSchema, "params"),
    validate(stockOperationSchema),
    inventoryController.deductStock
);

// =========================
// Transaction History
// =========================

router.get(
    "/:productId/transactions",
    validate(productIdParamSchema, "params"),
    inventoryController.getTransactionHistory
);

export default router;