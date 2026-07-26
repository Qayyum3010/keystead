import { Router } from "express";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/requireAuth";
import {
  createLease,
  createLeaseSchema,
  listLeases,
  getLease,
  updateLease,
  updateLeaseSchema,
  terminateLease,
  renewLease,
  renewLeaseSchema,
} from "../controllers/leaseController";

const router = Router();

router.get("/", requireAuth, listLeases);
router.get("/:id", requireAuth, getLease);
router.post("/", requireAuth, validate(createLeaseSchema), createLease);
router.patch("/:id", requireAuth, validate(updateLeaseSchema), updateLease);
router.post("/:id/terminate", requireAuth, terminateLease);
router.post("/:id/renew", requireAuth, validate(renewLeaseSchema), renewLease);

export default router;
