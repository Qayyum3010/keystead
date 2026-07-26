"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.startScheduler = startScheduler;
const node_cron_1 = __importDefault(require("node-cron"));
const generateRentCharges_1 = require("./generateRentCharges");
const applyLateFees_1 = require("./applyLateFees");
/**
 * Registers all scheduled jobs. Called once from index.ts on server start.
 * Dev default: both jobs run daily at 02:00 server time — each job checks
 * its own due-date/grace-period logic internally (idempotent), so a daily
 * tick safely catches every lease's actual due day without per-lease cron
 * expressions. Late fees run a few minutes after rent charges so any charge
 * created earlier the same tick is never immediately flagged overdue.
 */
function startScheduler() {
    const rentChargeSchedule = process.env.RENT_CHARGE_CRON ?? "0 2 * * *";
    const lateFeeSchedule = process.env.LATE_FEE_CRON ?? "10 2 * * *";
    node_cron_1.default.schedule(rentChargeSchedule, async () => {
        console.log(`[scheduler] Running generateRentCharges at ${new Date().toISOString()}`);
        try {
            const result = await (0, generateRentCharges_1.generateRentCharges)();
            console.log("[scheduler] generateRentCharges result:", result);
        }
        catch (err) {
            console.error("[scheduler] generateRentCharges failed:", err);
        }
    });
    node_cron_1.default.schedule(lateFeeSchedule, async () => {
        console.log(`[scheduler] Running applyLateFees at ${new Date().toISOString()}`);
        try {
            const result = await (0, applyLateFees_1.applyLateFees)();
            console.log("[scheduler] applyLateFees result:", result);
        }
        catch (err) {
            console.error("[scheduler] applyLateFees failed:", err);
        }
    });
    console.log(`[scheduler] Rent charge job scheduled: "${rentChargeSchedule}"`);
    console.log(`[scheduler] Late fee job scheduled: "${lateFeeSchedule}"`);
}
