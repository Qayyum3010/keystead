import { Router } from "express";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/requireAuth";
import { createLease, createLeaseSchema } from "../controllers/leaseController";

const router = Router();

router.post("/", requireAuth, validate(createLeaseSchema), createLease);

export default router;
