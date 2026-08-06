import { getRedisClient } from "../config/redis.js";

class CartRepository {

    get redis() {
        return getRedisClient();
    }

    get ttl() {
        return Number(process.env.CART_TTL) || 172800;
    }

    getCartKey(userId) {
        return `cart:${userId}`;
    }

    async getCart(userId) {
        const cart = await this.redis.get(this.getCartKey(userId));

        if (!cart) {
            return null;
        }

        return JSON.parse(cart);
    }

    async saveCart(userId, cart) {
        await this.redis.set(
            this.getCartKey(userId),
            JSON.stringify(cart),
            "EX",
            this.ttl
        );

        return cart;
    }

    async deleteCart(userId) {
        return this.redis.del(this.getCartKey(userId));
    }

    async cartExists(userId) {
        const exists = await this.redis.exists(this.getCartKey(userId));

        return exists === 1;
    }
}

export default new CartRepository();