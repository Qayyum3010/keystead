// Run with: npx ts-node backend/scripts/sendTestEmail.ts <template> <to-email>
// e.g. npx ts-node backend/scripts/sendTestEmail.ts tenantInvite you@example.com
import "dotenv/config";
import { sendEmail } from "../src/services/emailService";
import { tenantInviteEmail } from "../src/emails/templates/tenantInvite";
import { paymentReceiptEmail } from "../src/emails/templates/paymentReceipt";
import { paymentReceivedLandlordEmail } from "../src/emails/templates/paymentReceivedLandlord";
import { rentDueReminderEmail } from "../src/emails/templates/rentDueReminder";
import { rentOverdueAlertEmail } from "../src/emails/templates/rentOverdueAlert";

const TEMPLATES: Record<string, () => { subject: string; html: string }> = {
  tenantInvite: () =>
    tenantInviteEmail({
      tenantName: "Jordan Rivera",
      propertyName: "Maple Ridge Apartments",
      unitNumber: "101",
      acceptUrl: "https://example.com/accept-invite/test",
    }),
  paymentReceipt: () =>
    paymentReceiptEmail({
      tenantName: "Jordan Rivera",
      amount: 1450,
      paidDate: new Date(),
      propertyName: "Maple Ridge Apartments",
      unitNumber: "101",
      receiptUrl: "https://example.com/receipt/test",
    }),
  paymentReceivedLandlord: () =>
    paymentReceivedLandlordEmail({
      landlordName: "Sam Okafor",
      tenantName: "Jordan Rivera",
      amount: 1450,
      paidDate: new Date(),
      propertyName: "Maple Ridge Apartments",
      unitNumber: "101",
      dashboardUrl: "https://example.com/dashboard",
    }),
  rentDueReminder: () =>
    rentDueReminderEmail({
      tenantName: "Jordan Rivera",
      amount: 1450,
      dueDate: new Date(Date.now() + 3 * 86400000),
      propertyName: "Maple Ridge Apartments",
      unitNumber: "101",
      payUrl: "https://example.com/pay",
    }),
  rentOverdueAlert: () =>
    rentOverdueAlertEmail({
      tenantName: "Jordan Rivera",
      amount: 1450,
      dueDate: new Date(Date.now() - 5 * 86400000),
      daysOverdue: 5,
      propertyName: "Maple Ridge Apartments",
      unitNumber: "101",
      payUrl: "https://example.com/pay",
    }),
};

async function main() {
  const [, , templateKey, to] = process.argv;
  const build = TEMPLATES[templateKey];
  if (!build || !to) {
    console.error(
      `Usage: npx ts-node backend/scripts/sendTestEmail.ts <${Object.keys(TEMPLATES).join("|")}> <to-email>`,
    );
    process.exit(1);
  }
  const { subject, html } = build();
  await sendEmail({ to, subject, html });
  console.log(`Sent "${templateKey}" to ${to}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
