import prisma from "../config/prisma.js";

class InventoryTransactionRepository {
    async create(data) {
        return prisma.inventoryTransaction.create({
            data,
        });
    }

    async findByInventoryId(inventoryId) {
        return prisma.inventoryTransaction.findMany({
            where: {
                inventoryId,
            },
            orderBy: {
                createdAt: "desc",
            },
        });
    }

    async findAll() {
        return prisma.inventoryTransaction.findMany({
            include: {
                inventory: true,
            },
            orderBy: {
                createdAt: "desc",
            },
        });
    }
}

export default new InventoryTransactionRepository();