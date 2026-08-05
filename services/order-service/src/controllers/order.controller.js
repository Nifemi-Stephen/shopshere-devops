import orderService from "../services/order.service.js";
import ApiResponse from "../utils/apiResponse.js";

class OrderController {
    async createOrder(req, res, next) {
        try {
            const order = await orderService.createOrder(req.body);

            return ApiResponse.success(
                res,
                201,
                "Order created successfully.",
                order
            );
        } catch (error) {
            next(error);
        }
    }

    async getOrders(req, res, next) {
        try {
            const orders = await orderService.getOrders();

            return ApiResponse.success(
                res,
                200,
                "Orders retrieved successfully.",
                orders
            );
        } catch (error) {
            next(error);
        }
    }

    async getOrder(req, res, next) {
        try {
            const order = await orderService.getOrder(req.params.id);

            return ApiResponse.success(
                res,
                200,
                "Order retrieved successfully.",
                order
            );
        } catch (error) {
            next(error);
        }
    }

    async deleteOrder(req, res, next) {
        try {
            await orderService.deleteOrder(req.params.id);

            return ApiResponse.success(
                res,
                200,
                "Order deleted successfully."
            );
        } catch (error) {
            next(error);
        }
    }

    async confirmOrder(req, res, next) {
        try {
            console.log("confirmOrder controller reached");

            const order = await orderService.updateOrderStatus(
                req.params.id,
                "CONFIRMED"
            );

            return ApiResponse.success(
                res,
                200,
                "Order confirmed successfully.",
                order
            );
        } catch (error) {
            console.error(error);
            next(error);
        }
    }

    async payOrder(req, res, next) {
        try {
            const order = await orderService.updateOrderStatus(
                req.params.id,
                "PAID"
            );

            return ApiResponse.success(
                res,
                200,
                "Order marked as paid successfully.",
                order
            );
        } catch (error) {
            next(error);
        }
    }

    async shipOrder(req, res, next) {
        try {
            const order = await orderService.updateOrderStatus(
                req.params.id,
                "SHIPPED"
            );

            return ApiResponse.success(
                res,
                200,
                "Order shipped successfully.",
                order
            );
        } catch (error) {
            next(error);
        }
    }

    async deliverOrder(req, res, next) {
        try {
            const order = await orderService.updateOrderStatus(
                req.params.id,
                "DELIVERED"
            );

            return ApiResponse.success(
                res,
                200,
                "Order delivered successfully.",
                order
            );
        } catch (error) {
            next(error);
        }
    }

    async cancelOrder(req, res, next) {
        try {
            const order = await orderService.updateOrderStatus(
                req.params.id,
                "CANCELLED"
            );

            return ApiResponse.success(
                res,
                200,
                "Order cancelled successfully.",
                order
            );
        } catch (error) {
            next(error);
        }
    }

    async refundOrder(req, res, next) {
        try {
            const order = await orderService.updateOrderStatus(
                req.params.id,
                "REFUNDED"
            );

            return ApiResponse.success(
                res,
                200,
                "Order refunded successfully.",
                order
            );
        } catch (error) {
            next(error);
        }
    }
}

export default new OrderController();