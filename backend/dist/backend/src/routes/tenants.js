"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const requireAuth_1 = require("../middleware/requireAuth");
const tenantController_1 = require("../controllers/tenantController");
const router = (0, express_1.Router)();
router.get("/", requireAuth_1.requireAuth, tenantController_1.listTenants);
exports.default = router;
