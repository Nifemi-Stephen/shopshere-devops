import prisma from "../config/prisma.js";

class InventoryRepository {
    async findAll() {
        return prisma.inventory.findMany({
            where: {
                deletedAt: null,
            },
            include: {
                transactions: true,
            },
            orderBy: {
                createdAt: "desc",
            },
        });
    }

    async findByProductId(productId) {
        return prisma.inventory.findFirst({
            where: {
                productId,
                deletedAt: null,
            },
            include: {
                transactions: true,
            },
        });
    }

    async create(data) {
        return prisma.inventory.create({
            data,
            include: {
                transactions: true,
            },
        });
    }

    async update(productId, data) {
        return prisma.inventory.update({
            where: {
                productId,
            },
            data,
            include: {
                transactions: true,
            },
        });
    }

    async softDelete(productId) {
        return prisma.inventory.update({
            where: {
                productId,
            },
            data: {
                deletedAt: new Date(),
            },
        });
    }
}

export default new InventoryRepository();