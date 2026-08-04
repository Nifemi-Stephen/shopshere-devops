import { Router } from "express";

import inventoryRoutes from "./inventory.routes.js";
import versionRoutes from "./version.routes.js";

const router = Router();

router.use("/", versionRoutes);
router.use("/inventory", inventoryRoutes);

export default router;