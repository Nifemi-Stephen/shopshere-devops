import prisma from "../config/prisma.js";
import orderRepository from "../repositories/order.repository.js";
import orderItemRepository from "../repositories/order-item.repository.js";
import NotFoundError from "../errors/NotFoundError.js";
import BadRequestError from "../errors/BadRequestError.js";

class OrderService {
    generateOrderNumber() {
        const date = new Date();

        const yyyy = date.getFullYear();
        const mm = String(date.getMonth() + 1).padStart(2, "0");
        const dd = String(date.getDate()).padStart(2, "0");

        const random = Math.random()
            .toString(36)
            .substring(2, 8)
            .toUpperCase();

        return `ORD-${yyyy}${mm}${dd}-${random}`;
    }

    calculateTotal(items) {
        return items.reduce((total, item) => {
            return total + Number(item.unitPrice) * Number(item.quantity);
        }, 0);
    }

    isValidStatusTransition(currentStatus, newStatus) {
        const transitions = {
            PENDING: ["CONFIRMED", "CANCELLED"],
            CONFIRMED: ["PAID", "CANCELLED"],
            PAID: ["SHIPPED", "REFUNDED"],
            SHIPPED: ["DELIVERED"],
            DELIVERED: [],
            CANCELLED: [],
            REFUNDED: [],
        };

        return transitions[currentStatus]?.includes(newStatus);
    }

    async createOrder(payload) {
        const { customerId, items } = payload;

        if (!items || items.length === 0) {
            throw new BadRequestError("An order must contain at least one item.");
        }

        const totalAmount = this.calculateTotal(items);

        const orderNumber = this.generateOrderNumber();

        return prisma.$transaction(async (tx) => {
            const order = await tx.order.create({
                data: {
                    orderNumber,
                    customerId,
                    totalAmount,
                },
            });

            const orderItems = items.map((item) => ({
                orderId: order.id,
                productId: item.productId,
                productName: item.productName,
                unitPrice: item.unitPrice,
                quantity: item.quantity,
                subtotal: Number(item.unitPrice) * Number(item.quantity),
            }));

            await tx.orderItem.createMany({
                data: orderItems,
            });

            return tx.order.findUnique({
                where: {
                    id: order.id,
                },
                include: {
                    items: true,
                },
            });
        });
    }
    async updateOrderStatus(id, newStatus) {
        const order = await orderRepository.findById(id);

        if (!order) {
            throw new NotFoundError("Order");
        }

        if (!this.isValidStatusTransition(order.status, newStatus)) {
            throw new BadRequestError(
                `Cannot change order status from ${order.status} to ${newStatus}.`
            );
        }

        return orderRepository.updateStatus(id, newStatus);
    }
    async getOrders() {
        return orderRepository.findAll();
    }

    async getOrder(id) {
        const order = await orderRepository.findById(id);

        if (!order) {
            throw new NotFoundError("Order");
        }

        return order;
    }

    async deleteOrder(id) {
        const order = await orderRepository.findById(id);

        if (!order) {
            throw new NotFoundError("Order");
        }

        return orderRepository.softDelete(id);
    }
}

export default new OrderService();