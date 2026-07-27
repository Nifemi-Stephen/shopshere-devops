const prisma = require("../config/prisma");

class ProductRepository {
    async create(data) {
        return prisma.product.create({
            data,
        });
    }

    async findAll() {
        return prisma.product.findMany({
            where: {
                deletedAt: null,
            },
            include: {
                category: true,
            },
            orderBy: {
                createdAt: "desc",
            },
        });
    }

    async findById(id) {
        return prisma.product.findFirst({
            where: {
                id,
                deletedAt: null,
            },
            include: {
                category: true,
            },
        });
    }

    async findBySlug(slug) {
        return prisma.product.findFirst({
            where: {
                slug,
                deletedAt: null,
            },
            include: {
                category: true,
            },
        });
    }

    async findBySku(sku) {
        return prisma.product.findUnique({
            where: {
                sku,
            },
        });
    }

    async update(id, data) {
        return prisma.product.update({
            where: {
                id,
            },
            data,
        });
    }

    async softDelete(id) {
        return prisma.product.update({
            where: {
                id,
            },
            data: {
                deletedAt: new Date(),
            },
        });
    }
}

module.exports = new ProductRepository();