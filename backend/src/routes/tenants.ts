import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth";
import { listTenants, getTenantDetail } from "../controllers/tenantController";

const router = Router();

router.get("/", requireAuth, listTenants);
router.get("/:id", requireAuth, getTenantDetail);

export default router;
