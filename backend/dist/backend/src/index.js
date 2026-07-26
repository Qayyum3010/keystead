"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const auth_1 = __importDefault(require("./routes/auth"));
const properties_1 = __importDefault(require("./routes/properties"));
const units_1 = __importDefault(require("./routes/units"));
const leases_1 = __importDefault(require("./routes/leases"));
const payments_1 = __importStar(require("./routes/payments"));
const webhooks_1 = __importDefault(require("./routes/webhooks"));
const maintenance_1 = __importDefault(require("./routes/maintenance"));
const notifications_1 = __importDefault(require("./routes/notifications"));
const dashboard_1 = __importDefault(require("./routes/dashboard"));
const tenants_1 = __importDefault(require("./routes/tenants"));
const team_1 = __importDefault(require("./routes/team"));
const reports_1 = __importDefault(require("./routes/reports"));
const uploads_1 = __importDefault(require("./routes/uploads"));
const listings_1 = __importStar(require("./routes/listings"));
const applications_1 = __importStar(require("./routes/applications"));
const vendors_1 = __importDefault(require("./routes/vendors"));
const messages_1 = __importStar(require("./routes/messages"));
const scheduler_1 = require("./jobs/scheduler");
const rateLimit_1 = require("./middleware/rateLimit");
const errorHandler_1 = require("./middleware/errorHandler");
const app = (0, express_1.default)();
const PORT = process.env.PORT || 4000;
const allowedOrigins = [
    "http://localhost:5173",
];
app.use((0, cors_1.default)({
    origin: allowedOrigins,
    credentials: true,
}));
app.use("/webhooks", express_1.default.raw({ type: "application/json" }), webhooks_1.default);
app.use(express_1.default.json());
app.use("/auth", rateLimit_1.authRateLimit, auth_1.default);
app.use("/properties", properties_1.default);
app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
});
app.use("/units", units_1.default);
app.use("/leases", leases_1.default);
app.use("/leases/:leaseId/payments", rateLimit_1.paymentsRateLimit, payments_1.leasePaymentsRouter);
app.use("/leases/:leaseId/messages", messages_1.leaseMessagesRouter);
app.use("/payments", rateLimit_1.paymentsRateLimit, payments_1.default);
app.use("/maintenance-requests", maintenance_1.default);
app.use("/notifications", notifications_1.default);
app.use("/dashboard", dashboard_1.default);
app.use("/tenants", tenants_1.default);
app.use("/team", team_1.default);
app.use("/reports", reports_1.default);
app.use("/uploads", uploads_1.default);
app.use("/listings", listings_1.default);
app.use("/public/listings", listings_1.publicListingsRouter);
app.use("/applications", applications_1.default);
app.use("/public/apply", applications_1.publicApplicationsRouter);
app.use("/vendors", vendors_1.default);
app.use("/messages", messages_1.default);
(0, scheduler_1.startScheduler)();
app.listen(PORT, () => {
    console.log(`Keystead backend listening on port ${PORT}`);
});
app.use(errorHandler_1.errorHandler);
exports.default = app;
