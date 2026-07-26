import cron from "node-cron";
import { generateRentCharges } from "./generateRentCharges";
import { applyLateFees } from "./applyLateFees";

/**
 * Registers all scheduled jobs. Called once from index.ts on server start.
 * Dev default: both jobs run daily at 02:00 server time — each job checks
 * its own due-date/grace-period logic internally (idempotent), so a daily
 * tick safely catches every lease's actual due day without per-lease cron
 * expressions. Late fees run a few minutes after rent charges so any charge
 * created earlier the same tick is never immediately flagged overdue.
 */
export function startScheduler() {
  const rentChargeSchedule = process.env.RENT_CHARGE_CRON ?? "0 2 * * *";
  const lateFeeSchedule = process.env.LATE_FEE_CRON ?? "10 2 * * *";

  cron.schedule(rentChargeSchedule, async () => {
    console.log(`[scheduler] Running generateRentCharges at ${new Date().toISOString()}`);
    try {
      const result = await generateRentCharges();
      console.log("[scheduler] generateRentCharges result:", result);
    } catch (err) {
      console.error("[scheduler] generateRentCharges failed:", err);
    }
  });

  cron.schedule(lateFeeSchedule, async () => {
    console.log(`[scheduler] Running applyLateFees at ${new Date().toISOString()}`);
    try {
      const result = await applyLateFees();
      console.log("[scheduler] applyLateFees result:", result);
    } catch (err) {
      console.error("[scheduler] applyLateFees failed:", err);
    }
  });

  console.log(`[scheduler] Rent charge job scheduled: "${rentChargeSchedule}"`);
  console.log(`[scheduler] Late fee job scheduled: "${lateFeeSchedule}"`);
}
