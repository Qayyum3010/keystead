import { wrapEmail, formatCurrency, formatDate } from "./_shared";

export function rentDueReminderEmail(params: {
  tenantName: string;
  amount: number;
  dueDate: string | Date;
  propertyName: string;
  unitNumber: string;
  payUrl: string;
}): { subject: string; html: string } {
  const { tenantName, amount, dueDate, propertyName, unitNumber, payUrl } = params;

  return {
    subject: `Rent due ${formatDate(dueDate)} — ${formatCurrency(amount)}`,
    html: wrapEmail({
      previewText: `Reminder: ${formatCurrency(amount)} due ${formatDate(dueDate)}`,
      heading: "Rent due soon",
      bodyHtml: `
        <p>Hi ${tenantName},</p>
        <p>This is a friendly reminder that rent for ${propertyName}, Unit ${unitNumber} is due soon.</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:16px; border-top:1px solid #e5e7eb; border-bottom:1px solid #e5e7eb;">
          <tr>
            <td style="padding:10px 0; color:#6b7280;">Amount due</td>
            <td style="padding:10px 0; text-align:right; font-weight:700; color:#022448;">${formatCurrency(amount)}</td>
          </tr>
          <tr>
            <td style="padding:10px 0; color:#6b7280;">Due date</td>
            <td style="padding:10px 0; text-align:right;">${formatDate(dueDate)}</td>
          </tr>
        </table>
      `,
      ctaLabel: "Pay Now",
      ctaUrl: payUrl,
    }),
  };
}
