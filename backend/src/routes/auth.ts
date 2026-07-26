import { Router } from "express";
import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/requireAuth";
import {
  signup,
  signupSchema,
  login,
  loginSchema,
  logout,
  me,
  forgotPassword,
  forgotPasswordSchema,
  resetPassword,
  resetPasswordSchema,
  acceptInvite,
  acceptInviteSchema,
  checkVerificationStatus,
  resendVerification,
} from "../controllers/authController";

const router = Router();

router.post("/signup", validate(signupSchema), signup);
router.post("/login", validate(loginSchema), login);
router.post("/logout", logout);
router.get("/me", requireAuth, me);
router.post("/forgot-password", validate(forgotPasswordSchema), forgotPassword);
router.post("/reset-password", validate(resetPasswordSchema), resetPassword);
router.post("/accept-invite", validate(acceptInviteSchema), acceptInvite);
router.get("/verify-email/status", requireAuth, checkVerificationStatus);
router.post("/verify-email/resend", requireAuth, resendVerification);

export default router;