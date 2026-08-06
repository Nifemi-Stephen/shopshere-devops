import { Router } from "express";

import versionRoutes from "./version.routes.js";
import cartRoutes from "./cart.routes.js";

const router = Router();

router.use("/", versionRoutes);

router.use("/cart", cartRoutes);

export default router;