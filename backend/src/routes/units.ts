import { Router } from "express";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/requireAuth";
import {
  listUnits,
  createUnit,
  createUnitSchema,
  updateUnit,
  updateUnitSchema,
  deleteUnit,
} from "../controllers/unitController";

const router = Router();

router.get("/", requireAuth, listUnits);
router.post("/", requireAuth, validate(createUnitSchema), createUnit);
router.patch("/:id", requireAuth, validate(updateUnitSchema), updateUnit);
router.delete("/:id", requireAuth, deleteUnit);

export default router;
