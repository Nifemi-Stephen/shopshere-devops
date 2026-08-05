import prisma from "../config/prisma.js";

class OrderItemRepository {
    async create(data) {
        return prisma.orderItem.create({
            data,
        });
    }

    async createMany(data) {
        return prisma.orderItem.createMany({
            data,
        });
    }

    async findById(id) {
        return prisma.orderItem.findUnique({
            where: {
                id,
            },
        });
    }

    async findByOrderId(orderId) {
        return prisma.orderItem.findMany({
            where: {
                orderId,
            },
            orderBy: {
                createdAt: "asc",
            },
        });
    }

    async update(id, data) {
        return prisma.orderItem.update({
            where: {
                id,
            },
            data,
        });
    }

    async delete(id) {
        return prisma.orderItem.delete({
            where: {
                id,
            },
        });
    }

    async deleteByOrderId(orderId) {
        return prisma.orderItem.deleteMany({
            where: {
                orderId,
            },
        });
    }
}

export default new OrderItemRepository();