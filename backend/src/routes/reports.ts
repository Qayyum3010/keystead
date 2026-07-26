import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth";
import { getReports } from "../controllers/reportController";

const router = Router();

router.get("/", requireAuth, getReports);

export default router;
