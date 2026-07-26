"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.leaseMessagesRouter = void 0;
// backend/src/routes/messages.ts
const express_1 = require("express");
const validate_1 = require("../middleware/validate");
const requireAuth_1 = require("../middleware/requireAuth");
const messageController_1 = require("../controllers/messageController");
const router = (0, express_1.Router)();
// Mounted at "/messages" in index.ts.
router.patch("/:id/read", requireAuth_1.requireAuth, messageController_1.markMessageRead);
exports.default = router;
// Sub-router mounted at "/leases/:leaseId/messages" in index.ts.
exports.leaseMessagesRouter = (0, express_1.Router)({ mergeParams: true });
exports.leaseMessagesRouter.get("/", requireAuth_1.requireAuth, messageController_1.listMessages);
exports.leaseMessagesRouter.post("/", requireAuth_1.requireAuth, (0, validate_1.validate)(messageController_1.createMessageSchema), messageController_1.createMessage);
