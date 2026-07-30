import { wrapEmail, formatCurrency, formatDate } from "./_shared";

export function paymentReceiptEmail(params: {
  tenantName: string;
  amount: number;
  paidDate: string | Date;
  propertyName: string;
  unitNumber: string;
  receiptUrl: string;
}): { subject: string; html: string } {
  const { tenantName, amount, paidDate, propertyName, unitNumber, receiptUrl } = params;

  return {
    subject: `Payment received — ${formatCurrency(amount)}`,
    html: wrapEmail({
      previewText: `Your payment of ${formatCurrency(amount)} was received`,
      heading: "Payment received",
      bodyHtml: `
        <p>Hi ${tenantName},</p>
        <p>We've received your payment for ${propertyName}, Unit ${unitNumber}.</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:16px; border-top:1px solid #e5e7eb; border-bottom:1px solid #e5e7eb;">
          <tr>
            <td style="padding:10px 0; color:#6b7280;">Amount</td>
            <td style="padding:10px 0; text-align:right; font-weight:700; color:#022448;">${formatCurrency(amount)}</td>
          </tr>
          <tr>
            <td style="padding:10px 0; color:#6b7280;">Date</td>
            <td style="padding:10px 0; text-align:right;">${formatDate(paidDate)}</td>
          </tr>
        </table>
      `,
      ctaLabel: "View Receipt",
      ctaUrl: receiptUrl,
    }),
  };
}
