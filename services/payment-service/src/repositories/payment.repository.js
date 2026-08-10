import prisma from "../config/prisma.js";

class PaymentRepository {
    async create(data) {
        return prisma.payment.create({
            data,
        });
    }

    async findAll() {
        return prisma.payment.findMany({
            where: {
                deletedAt: null,
            },
            orderBy: {
                createdAt: "desc",
            },
        });
    }

    async findById(id) {
        return prisma.payment.findFirst({
            where: {
                id,
                deletedAt: null,
            },
        });
    }

    async findByReference(paymentReference) {
        return prisma.payment.findFirst({
            where: {
                paymentReference,
                deletedAt: null,
            },
        });
    }

    async update(id, data) {
        return prisma.payment.update({
            where: {
                id,
            },
            data,
        });
    }

    async updateStatus(id, status) {
        return prisma.payment.update({
            where: {
                id,
            },
            data: {
                status,
            },
        });
    }

    async softDelete(id) {
        return prisma.payment.update({
            where: {
                id,
            },
            data: {
                deletedAt: new Date(),
            },
        });
    }
}

export default new PaymentRepository();