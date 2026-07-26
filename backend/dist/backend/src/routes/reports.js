"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const requireAuth_1 = require("../middleware/requireAuth");
const reportController_1 = require("../controllers/reportController");
const router = (0, express_1.Router)();
router.get("/", requireAuth_1.requireAuth, reportController_1.getReports);
exports.default = router;
