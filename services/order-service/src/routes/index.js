import { Router } from "express";

import versionRoutes from "./version.routes.js";
import orderRoutes from "./order.routes.js";

const router = Router();

router.use("/", versionRoutes);

router.use("/orders", orderRoutes);

export default router;