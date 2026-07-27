const express = require("express");

const productRoutes = require("./product.routes");
const categoryRoutes = require("./category.routes");
const versionRoutes = require("./version.routes");

const router = express.Router();

router.use("/", versionRoutes);
router.use("/products", productRoutes);
router.use("/categories", categoryRoutes);

module.exports = router;