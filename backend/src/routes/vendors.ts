// backend/src/routes/vendors.ts
import { Router } from "express";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/requireAuth";
import {
  listVendors,
  createVendor,
  createVendorSchema,
  updateVendor,
  updateVendorSchema,
  deleteVendor,
} from "../controllers/vendorController";

const router = Router();

router.get("/", requireAuth, listVendors);
router.post("/", requireAuth, validate(createVendorSchema), createVendor);
router.patch("/:id", requireAuth, validate(updateVendorSchema), updateVendor);
router.delete("/:id", requireAuth, deleteVendor);

export default router;
