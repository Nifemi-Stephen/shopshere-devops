import cartService from "../services/cart.service.js";
import ApiResponse from "../utils/apiResponse.js";

class CartController {
    async getCart(req, res, next) {
        try {
            const { userId } = req.params;

            const cart = await cartService.getCart(userId);

            return ApiResponse.success(
                res,
                200,
                "Cart retrieved successfully.",
                cart
            );
        } catch (error) {
            next(error);
        }
    }

    async addItem(req, res, next) {
        try {
            const { userId } = req.params;

            const cart = await cartService.addItem(
                userId,
                req.body
            );

            return ApiResponse.success(
                res,
                200,
                "Item added to cart successfully.",
                cart
            );
        } catch (error) {
            next(error);
        }
    }

    async updateItemQuantity(req, res, next) {
        try {
            const { userId, productId } = req.params;
            const { quantity } = req.body;

            const cart = await cartService.updateItemQuantity(
                userId,
                productId,
                quantity
            );

            return ApiResponse.success(
                res,
                200,
                "Item quantity updated successfully.",
                cart
            );
        } catch (error) {
            next(error);
        }
    }

    async removeItem(req, res, next) {
        try {
            const { userId, productId } = req.params;

            const cart = await cartService.removeItem(
                userId,
                productId
            );

            return ApiResponse.success(
                res,
                200,
                "Item removed from cart successfully.",
                cart
            );
        } catch (error) {
            next(error);
        }
    }

    async clearCart(req, res, next) {
        try {
            const { userId } = req.params;

            await cartService.clearCart(userId);

            return ApiResponse.success(
                res,
                200,
                "Cart cleared successfully."
            );
        } catch (error) {
            next(error);
        }
    }

    async getCheckoutSummary(req, res, next) {
        try {
            const { userId } = req.params;

            const summary =
                await cartService.getCheckoutSummary(userId);

            return ApiResponse.success(
                res,
                200,
                "Checkout summary retrieved successfully.",
                summary
            );
        } catch (error) {
            next(error);
        }
    }

}

export default new CartController();