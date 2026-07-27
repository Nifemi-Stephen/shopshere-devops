const { PrismaClient, ProductStatus } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
    // Categories
    const electronics = await prisma.category.upsert({
        where: { name: "Electronics" },
        update: {},
        create: {
            name: "Electronics",
            description: "Laptops, phones, tablets and accessories",
        },
    });

    const fashion = await prisma.category.upsert({
        where: { name: "Fashion" },
        update: {},
        create: {
            name: "Fashion",
            description: "Clothing, shoes and accessories",
        },
    });

    const home = await prisma.category.upsert({
        where: { name: "Home & Kitchen" },
        update: {},
        create: {
            name: "Home & Kitchen",
            description: "Home appliances and kitchen essentials",
        },
    });

    // Products
    await prisma.product.upsert({
        where: { sku: "LAPTOP-001" },
        update: {},
        create: {
            name: "MacBook Pro 16",
            slug: "macbook-pro-16",
            description: "Apple MacBook Pro with M-series processor",
            sku: "LAPTOP-001",
            price: 2499.99,
            imageUrl: "https://example.com/images/macbook-pro.jpg",
            status: ProductStatus.ACTIVE,
            categoryId: electronics.id,
        },
    });

    await prisma.product.upsert({
        where: { sku: "PHONE-001" },
        update: {},
        create: {
            name: "iPhone 17 Pro",
            slug: "iphone-17-pro",
            description: "Latest Apple flagship smartphone",
            sku: "PHONE-001",
            price: 1299.99,
            imageUrl: "https://example.com/images/iphone.jpg",
            status: ProductStatus.ACTIVE,
            categoryId: electronics.id,
        },
    });

    await prisma.product.upsert({
        where: { sku: "SHOE-001" },
        update: {},
        create: {
            name: "Running Shoes",
            slug: "running-shoes",
            description: "Comfortable running shoes",
            sku: "SHOE-001",
            price: 89.99,
            imageUrl: "https://example.com/images/shoes.jpg",
            status: ProductStatus.ACTIVE,
            categoryId: fashion.id,
        },
    });

    await prisma.product.upsert({
        where: { sku: "BLENDER-001" },
        update: {},
        create: {
            name: "Kitchen Blender",
            slug: "kitchen-blender",
            description: "High-speed kitchen blender",
            sku: "BLENDER-001",
            price: 149.99,
            imageUrl: "https://example.com/images/blender.jpg",
            status: ProductStatus.ACTIVE,
            categoryId: home.id,
        },
    });

    console.log("✅ Database seeded successfully.");
}

main()
    .catch((error) => {
        console.error(error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });