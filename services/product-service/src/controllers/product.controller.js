const productService = require("../services/product.service");
const ApiResponse = require("../utils/apiResponse");

class ProductController {
    async createProduct(req, res, next) {
        try {
            const product = await productService.createProduct(req.body);

            return ApiResponse.success(
                res,
                201,
                "Product created successfully.",
                product
            );
        } catch (error) {
            next(error);
        }
    }

    async getAllProducts(req, res, next) {
        try {
            const products = await productService.getAllProducts();

            return ApiResponse.success(
                res,
                200,
                "Products retrieved successfully.",
                products
            );
        } catch (error) {
            next(error);
        }
    }

    async getProductById(req, res, next) {
        try {
            const product = await productService.getProductById(req.params.id);

            return ApiResponse.success(
                res,
                200,
                "Product retrieved successfully.",
                product
            );
        } catch (error) {
            next(error);
        }
    }

    async getProductBySlug(req, res, next) {
        try {
            const product = await productService.getProductBySlug(req.params.slug);

            return ApiResponse.success(
                res,
                200,
                "Product retrieved successfully.",
                product
            );
        } catch (error) {
            next(error);
        }
    }

    async updateProduct(req, res, next) {
        try {
            const product = await productService.updateProduct(
                req.params.id,
                req.body
            );

            return ApiResponse.success(
                res,
                200,
                "Product updated successfully.",
                product
            );
        } catch (error) {
            next(error);
        }
    }

    async deleteProduct(req, res, next) {
        try {
            await productService.deleteProduct(req.params.id);

            return ApiResponse.success(
                res,
                200,
                "Product deleted successfully."
            );
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new ProductController();