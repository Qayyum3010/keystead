import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth";
import { validate } from "../middleware/validate";
import {
  requestSignedUploadUrl,
  createSignedUploadUrlSchema,
} from "../controllers/uploadController";

const router = Router();

router.post(
  "/signed-url",
  requireAuth,
  validate(createSignedUploadUrlSchema),
  requestSignedUploadUrl,
);

export default router;
