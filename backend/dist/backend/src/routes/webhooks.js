"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const webhookController_1 = require("../controllers/webhookController");
const router = (0, express_1.Router)();
// NOTE: raw-body parsing middleware is applied where this router is
// mounted in index.ts (must run BEFORE express.json() for this path).
router.post("/stripe", webhookController_1.handleStripeWebhook);
exports.default = router;
