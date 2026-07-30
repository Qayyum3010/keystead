import { wrapEmail, formatCurrency, formatDate } from "./_shared";

export function rentOverdueAlertEmail(params: {
  tenantName: string;
  amount: number;
  dueDate: string | Date;
  daysOverdue: number;
  propertyName: string;
  unitNumber: string;
  payUrl: string;
}): { subject: string; html: string } {
  const { tenantName, amount, dueDate, daysOverdue, propertyName, unitNumber, payUrl } =
    params;

  return {
    subject: `Rent overdue (${daysOverdue}d) — ${formatCurrency(amount)}`,
    html: wrapEmail({
      previewText: `Your rent payment is ${daysOverdue} day(s) overdue`,
      heading: "Rent payment overdue",
      bodyHtml: `
        <p>Hi ${tenantName},</p>
        <p>Rent for ${propertyName}, Unit ${unitNumber} is now <strong style="color:#b3261e;">${daysOverdue} day${daysOverdue === 1 ? "" : "s"} overdue</strong>. Please make a payment as soon as possible to avoid a late fee, if one hasn't already been applied.</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:16px; border-top:1px solid #e5e7eb; border-bottom:1px solid #e5e7eb;">
          <tr>
            <td style="padding:10px 0; color:#6b7280;">Amount due</td>
            <td style="padding:10px 0; text-align:right; font-weight:700; color:#b3261e;">${formatCurrency(amount)}</td>
          </tr>
          <tr>
            <td style="padding:10px 0; color:#6b7280;">Original due date</td>
            <td style="padding:10px 0; text-align:right;">${formatDate(dueDate)}</td>
          </tr>
        </table>
      `,
      ctaLabel: "Pay Now",
      ctaUrl: payUrl,
    }),
  };
}
