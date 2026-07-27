import { Router } from "express";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/requireAuth";
import {
  createLease,
  createLeaseSchema,
  listLeases,
  getLease,
  getLeaseDocument,
  updateLease,
  updateLeaseSchema,
  terminateLease,
  renewLease,
  renewLeaseSchema,
  signLease,
  signLeaseSchema,
} from "../controllers/leaseController";

const router = Router();

router.get("/", requireAuth, listLeases);
router.get("/:id", requireAuth, getLease);
router.get("/:id/document", requireAuth, getLeaseDocument);
router.post("/", requireAuth, validate(createLeaseSchema), createLease);
router.patch("/:id", requireAuth, validate(updateLeaseSchema), updateLease);
router.post("/:id/terminate", requireAuth, terminateLease);
router.post("/:id/renew", requireAuth, validate(renewLeaseSchema), renewLease);
router.post("/:id/sign", requireAuth, validate(signLeaseSchema), signLease);

export default router;
