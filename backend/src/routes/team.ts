import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth";
import { listTeam, revokeTeamMember } from "../controllers/teamController";

const router = Router();

router.get("/", requireAuth, listTeam);
router.patch("/:id/revoke", requireAuth, revokeTeamMember);

export default router;
