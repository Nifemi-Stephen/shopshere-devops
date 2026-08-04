import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    console.log("🌱 Seeding inventory...");

    const inventory = await prisma.inventory.create({
        data: {
            productId: "550e8400-e29b-41d4-a716-446655440000",
            quantity: 100,
            reservedQuantity: 5,
            reorderLevel: 10,
            transactions: {
                create: [
                    {
                        type: "IN",
                        quantity: 100,
                        reference: "Initial Stock",
                    },
                ],
            },
        },
        include: {
            transactions: true,
        },
    });

    console.log("✅ Inventory seeded:");
    console.log(inventory);
}

main()
    .catch((error) => {
        console.error(error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });