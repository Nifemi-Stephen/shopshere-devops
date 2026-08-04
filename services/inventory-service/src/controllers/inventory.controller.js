import inventoryService from "../services/inventory.service.js";
import inventoryTransactionRepository from "../repositories/inventory-transaction.repository.js";

class InventoryController {
    async getAllInventory(req, res, next) {
        try {
            const inventory = await inventoryService.getAllInventory();

            res.status(200).json({
                success: true,
                data: inventory,
            });
        } catch (error) {
            next(error);
        }
    }

    async getInventoryByProductId(req, res, next) {
        try {
            const inventory = await inventoryService.getInventoryByProductId(
                req.params.productId
            );

            res.status(200).json({
                success: true,
                data: inventory,
            });
        } catch (error) {
            next(error);
        }
    }

    async createInventory(req, res, next) {
        try {
            const inventory = await inventoryService.createInventory(req.body);

            res.status(201).json({
                success: true,
                message: "Inventory created successfully.",
                data: inventory,
            });
        } catch (error) {
            next(error);
        }
    }

    async updateInventory(req, res, next) {
        try {
            const inventory = await inventoryService.updateInventory(
                req.params.productId,
                req.body
            );

            res.status(200).json({
                success: true,
                message: "Inventory updated successfully.",
                data: inventory,
            });
        } catch (error) {
            next(error);
        }
    }

    async deleteInventory(req, res, next) {
        try {
            await inventoryService.deleteInventory(req.params.productId);

            res.status(200).json({
                success: true,
                message: "Inventory deleted successfully.",
            });
        } catch (error) {
            next(error);
        }
    }

    async restockInventory(req, res, next) {
        try {
            const { quantity, reference } = req.body;

            const inventory = await inventoryService.restockInventory(
                req.params.productId,
                quantity,
                reference
            );

            res.status(200).json({
                success: true,
                message: "Inventory restocked successfully.",
                data: inventory,
            });
        } catch (error) {
            next(error);
        }
    }

    async reserveStock(req, res, next) {
        try {
            const { quantity, reference } = req.body;

            const inventory = await inventoryService.reserveStock(
                req.params.productId,
                quantity,
                reference
            );

            res.status(200).json({
                success: true,
                message: "Stock reserved successfully.",
                data: inventory,
            });
        } catch (error) {
            next(error);
        }
    }

    async releaseStock(req, res, next) {
        try {
            const { quantity, reference } = req.body;

            const inventory = await inventoryService.releaseStock(
                req.params.productId,
                quantity,
                reference
            );

            res.status(200).json({
                success: true,
                message: "Reserved stock released successfully.",
                data: inventory,
            });
        } catch (error) {
            next(error);
        }
    }

    async deductStock(req, res, next) {
        try {
            const { quantity, reference } = req.body;

            const inventory = await inventoryService.deductStock(
                req.params.productId,
                quantity,
                reference
            );

            res.status(200).json({
                success: true,
                message: "Stock deducted successfully.",
                data: inventory,
            });
        } catch (error) {
            next(error);
        }
    }

    async getTransactionHistory(req, res, next) {
        try {
            const inventory = await inventoryService.getInventoryByProductId(
                req.params.productId
            );

            const transactions =
                await inventoryTransactionRepository.findByInventoryId(inventory.id);

            res.status(200).json({
                success: true,
                data: transactions,
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new InventoryController();