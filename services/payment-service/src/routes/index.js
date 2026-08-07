import { Router } from "express";

import healthRoutes from "./health.routes.js";
import readyRoutes from "./ready.routes.js";
import versionRoutes from "./version.routes.js";
import paymentRoutes from "./payment.routes.js";

const router = Router();

router.use(healthRoutes);
router.use(readyRoutes);
router.use(versionRoutes);
router.use(paymentRoutes);

export default router;