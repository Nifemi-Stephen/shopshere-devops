import prisma from "../config/prisma.js";

class OrderRepository {
    async create(data) {
        return prisma.order.create({
            data,
            include: {
                items: true,
            },
        });
    }

    async findAll() {
        return prisma.order.findMany({
            where: {
                deletedAt: null,
            },
            include: {
                items: true,
            },
            orderBy: {
                createdAt: "desc",
            },
        });
    }

    async findById(id) {
        return prisma.order.findFirst({
            where: {
                id,
                deletedAt: null,
            },
            include: {
                items: true,
            },
        });
    }

    async findByOrderNumber(orderNumber) {
        return prisma.order.findFirst({
            where: {
                orderNumber,
                deletedAt: null,
            },
            include: {
                items: true,
            },
        });
    }

    async update(id, data) {
        return prisma.order.update({
            where: {
                id,
            },
            data,
            include: {
                items: true,
            },
        });
    }

    async updateStatus(id, status) {
        return prisma.order.update({
            where: {
                id,
            },
            data: {
                status,
            },
            include: {
                items: true,
            },
        });
    }
    async softDelete(id) {
        return prisma.order.update({
            where: {
                id,
            },
            data: {
                deletedAt: new Date(),
            },
        });
    }
}

export default new OrderRepository();