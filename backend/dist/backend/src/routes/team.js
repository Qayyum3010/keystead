"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const requireAuth_1 = require("../middleware/requireAuth");
const teamController_1 = require("../controllers/teamController");
const router = (0, express_1.Router)();
router.get("/", requireAuth_1.requireAuth, teamController_1.listTeam);
router.patch("/:id/revoke", requireAuth_1.requireAuth, teamController_1.revokeTeamMember);
exports.default = router;
