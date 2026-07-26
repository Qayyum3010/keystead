"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const requireAuth_1 = require("../middleware/requireAuth");
const validate_1 = require("../middleware/validate");
const uploadController_1 = require("../controllers/uploadController");
const router = (0, express_1.Router)();
router.post("/signed-url", requireAuth_1.requireAuth, (0, validate_1.validate)(uploadController_1.createSignedUploadUrlSchema), uploadController_1.requestSignedUploadUrl);
exports.default = router;
