"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// backend/src/routes/vendors.ts
const express_1 = require("express");
const validate_1 = require("../middleware/validate");
const requireAuth_1 = require("../middleware/requireAuth");
const vendorController_1 = require("../controllers/vendorController");
const router = (0, express_1.Router)();
router.get("/", requireAuth_1.requireAuth, vendorController_1.listVendors);
router.post("/", requireAuth_1.requireAuth, (0, validate_1.validate)(vendorController_1.createVendorSchema), vendorController_1.createVendor);
router.patch("/:id", requireAuth_1.requireAuth, (0, validate_1.validate)(vendorController_1.updateVendorSchema), vendorController_1.updateVendor);
router.delete("/:id", requireAuth_1.requireAuth, vendorController_1.deleteVendor);
exports.default = router;
