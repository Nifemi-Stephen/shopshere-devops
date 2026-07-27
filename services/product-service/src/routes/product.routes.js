const express = require("express");

const productController = require("../controllers/product.controller");
const validate = require("../middlewares/validate.middleware");
const validateUuid = require("../middlewares/validateUuid.middleware");

const {
    createProductSchema,
    updateProductSchema,
} = require("../validations/product.validation");

const router = express.Router();

// Create Product
router.post(
    "/",
    validate(createProductSchema),
    productController.createProduct
);

// Get All Products
router.get("/", productController.getAllProducts);

// Get Product By Slug
router.get("/slug/:slug", productController.getProductBySlug);

// Get Product By ID
router.get(
    "/:id",
    validateUuid(),
    productController.getProductById
);

// Update Product
router.put(
    "/:id",
    validateUuid(),
    validate(updateProductSchema),
    productController.updateProduct
);

// Soft Delete Product
router.delete(
    "/:id",
    validateUuid(),
    productController.deleteProduct
);

module.exports = router;