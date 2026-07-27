const productRepository = require("../repositories/product.repository");
const categoryRepository = require("../repositories/category.repository");

const ConflictError = require("../errors/ConflictError");
const NotFoundError = require("../errors/NotFoundError");

class ProductService {
    async createProduct(data) {
        const category = await categoryRepository.findById(data.categoryId);

        if (!category) {
            throw new NotFoundError("Category");
        }

        const existingSku = await productRepository.findBySku(data.sku);

        if (existingSku) {
            throw new ConflictError("SKU already exists.");
        }

        return productRepository.create(data);
    }

    async getAllProducts() {
        return productRepository.findAll();
    }

    async getProductById(id) {
        const product = await productRepository.findById(id);

        if (!product) {
            throw new NotFoundError("Product");
        }

        return product;
    }

    async getProductBySlug(slug) {
        const product = await productRepository.findBySlug(slug);

        if (!product) {
            throw new NotFoundError("Product");
        }

        return product;
    }

    async updateProduct(id, data) {
        const product = await productRepository.findById(id);

        if (!product) {
            throw new NotFoundError("Product");
        }

        return productRepository.update(id, data);
    }

    async deleteProduct(id) {
        const product = await productRepository.findById(id);

        if (!product) {
            throw new NotFoundError("Product");
        }

        return productRepository.softDelete(id);
    }
}

module.exports = new ProductService();