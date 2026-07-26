import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth";
import { requireRole } from "../middleware/requireRole";
import {
  getLandlordDashboard,
  getTenantDashboard,
} from "../controllers/dashboardController";

const router = Router();

router.get(
  "/landlord",
  requireAuth,
  requireRole("LANDLORD", "PROPERTY_MANAGER"),
  getLandlordDashboard,
);
router.get("/tenant", requireAuth, requireRole("TENANT"), getTenantDashboard);

export default router;
