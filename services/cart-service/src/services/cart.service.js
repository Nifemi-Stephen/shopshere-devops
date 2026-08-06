import cartRepository from "../repositories/cart.repository.js";
import BadRequestError from "../errors/BadRequestError.js";

class CartService {
    async getCart(userId) {
        const cart = await cartRepository.getCart(userId);

        if (cart) {
            return cart;
        }

        return {
            userId,
            items: [],
            totalAmount: 0,
            totalItems: 0,
        };
    }

    async addItem(userId, item) {
        if (!item.productId) {
            throw new BadRequestError("Product ID is required.");
        }

        if (item.quantity <= 0) {
            throw new BadRequestError("Quantity must be greater than zero.");
        }

        const cart = await this.getCart(userId);

        const existingItem = cart.items.find(
            (cartItem) => cartItem.productId === item.productId
        );

        if (existingItem) {
            existingItem.quantity += item.quantity;
        } else {
            cart.items.push({
                productId: item.productId,
                name: item.name,
                price: Number(item.price),
                quantity: Number(item.quantity),
            });
        }

        this.calculateTotals(cart);

        await cartRepository.saveCart(userId, cart);

        return cart;
    }

    async updateItemQuantity(userId, productId, quantity) {
        if (quantity <= 0) {
            throw new BadRequestError(
                "Quantity must be greater than zero."
            );
        }

        const cart = await this.getCart(userId);

        const item = cart.items.find(
            (item) => item.productId === productId
        );

        if (!item) {
            throw new BadRequestError(
                "Product does not exist in the cart."
            );
        }

        item.quantity = quantity;

        this.calculateTotals(cart);

        await cartRepository.saveCart(userId, cart);

        return cart;
    }

    async removeItem(userId, productId) {
        const cart = await this.getCart(userId);

        cart.items = cart.items.filter(
            (item) => item.productId !== productId
        );

        this.calculateTotals(cart);

        await cartRepository.saveCart(userId, cart);

        return cart;
    }

    async clearCart(userId) {
        await cartRepository.deleteCart(userId);
    }

    async getCheckoutSummary(userId) {
        const cart = await this.getCart(userId);

        return {
            userId: cart.userId,
            items: cart.items,
            totalItems: cart.totalItems,
            totalAmount: cart.totalAmount,
        };
    }

    calculateTotals(cart) {
        cart.totalItems = cart.items.reduce(
            (sum, item) => sum + item.quantity,
            0
        );

        cart.totalAmount = cart.items.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );
    }
}

export default new CartService();