import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth";
import { listTenants } from "../controllers/tenantController";

const router = Router();

router.get("/", requireAuth, listTenants);

export default router;
