import inventoryRepository from "../repositories/inventory.repository.js";
import inventoryTransactionRepository from "../repositories/inventory-transaction.repository.js";

class InventoryService {
    async getInventoryOrThrow(productId) {
        const inventory = await inventoryRepository.findByProductId(productId);

        if (!inventory) {
            throw new Error("Inventory not found.");
        }

        return inventory;
    }

    async getAllInventory() {
        return inventoryRepository.findAll();
    }

    async getInventoryByProductId(productId) {
        return this.getInventoryOrThrow(productId);
    }

    async getTransactionHistory(productId) {
        const inventory = await this.getInventoryOrThrow(productId);

        return inventoryTransactionRepository.findByInventoryId(inventory.id);
    }

    async createInventory(data) {
        const existingInventory = await inventoryRepository.findByProductId(
            data.productId
        );

        if (existingInventory) {
            throw new Error("Inventory already exists for this product.");
        }

        return inventoryRepository.create(data);
    }

    async updateInventory(productId, data) {
        await this.getInventoryOrThrow(productId);

        return inventoryRepository.update(productId, data);
    }

    async restockInventory(productId, quantity, reference = "Restock") {
        const inventory = await this.getInventoryOrThrow(productId);

        const updatedInventory = await inventoryRepository.update(productId, {
            quantity: inventory.quantity + quantity,
        });

        await inventoryTransactionRepository.create({
            inventoryId: inventory.id,
            type: "IN",
            quantity,
            reference,
        });

        return updatedInventory;
    }

    async reserveStock(productId, quantity, reference = "Stock Reserved") {
        const inventory = await this.getInventoryOrThrow(productId);

        if (quantity <= 0) {
            throw new Error("Reservation quantity must be greater than zero.");
        }

        const availableStock =
            inventory.quantity - inventory.reservedQuantity;

        if (quantity > availableStock) {
            throw new Error("Insufficient available stock.");
        }

        const updatedInventory = await inventoryRepository.update(productId, {
            reservedQuantity: inventory.reservedQuantity + quantity,
        });

        await inventoryTransactionRepository.create({
            inventoryId: inventory.id,
            type: "RESERVE",
            quantity,
            reference,
        });

        return updatedInventory;
    }

    async releaseStock(productId, quantity, reference = "Stock Released") {
        const inventory = await this.getInventoryOrThrow(productId);

        if (quantity <= 0) {
            throw new Error("Release quantity must be greater than zero.");
        }

        if (quantity > inventory.reservedQuantity) {
            throw new Error(
                "Cannot release more stock than is currently reserved."
            );
        }

        const updatedInventory = await inventoryRepository.update(productId, {
            reservedQuantity: inventory.reservedQuantity - quantity,
        });

        await inventoryTransactionRepository.create({
            inventoryId: inventory.id,
            type: "RELEASE",
            quantity,
            reference,
        });

        return updatedInventory;
    }

    async deductStock(productId, quantity, reference = "Order Completed") {
        const inventory = await this.getInventoryOrThrow(productId);

        if (quantity <= 0) {
            throw new Error("Deduction quantity must be greater than zero.");
        }

        if (quantity > inventory.reservedQuantity) {
            throw new Error(
                "Cannot deduct more stock than is currently reserved."
            );
        }

        if (quantity > inventory.quantity) {
            throw new Error("Insufficient stock.");
        }

        const updatedInventory = await inventoryRepository.update(productId, {
            quantity: inventory.quantity - quantity,
            reservedQuantity: inventory.reservedQuantity - quantity,
        });

        await inventoryTransactionRepository.create({
            inventoryId: inventory.id,
            type: "OUT",
            quantity,
            reference,
        });

        return updatedInventory;
    }

    async deleteInventory(productId) {
        await this.getInventoryOrThrow(productId);

        return inventoryRepository.softDelete(productId);
    }
}

export default new InventoryService();