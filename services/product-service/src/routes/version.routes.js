const express = require("express");
const {
    version,
    health,
    ready,
} = require("../controllers/version.controller");

const router = express.Router();

router.get("/version", version);
router.get("/health", health);
router.get("/ready", ready);

module.exports = router;