import { Router } from "express";

import {
    version,
    health,
    ready,
} from "../controllers/version.controller.js";

const router = Router();

router.get("/version", version);
router.get("/health", health);
router.get("/ready", ready);

export default router;