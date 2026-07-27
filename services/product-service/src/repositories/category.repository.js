const prisma = require("../config/prisma");

class CategoryRepository {
    async create(data) {
        return prisma.category.create({
            data,
        });
    }

    async findAll() {
        return prisma.category.findMany({
            orderBy: {
                name: "asc",
            },
        });
    }

    async findById(id) {
        return prisma.category.findUnique({
            where: {
                id,
            },
        });
    }

    async findByName(name) {
        return prisma.category.findUnique({
            where: {
                name,
            },
        });
    }
}

module.exports = new CategoryRepository();