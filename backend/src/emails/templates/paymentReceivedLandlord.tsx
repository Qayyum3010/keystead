import { wrapEmail, formatCurrency, formatDate } from "./_shared";

export function paymentReceivedLandlordEmail(params: {
  landlordName: string;
  tenantName: string;
  amount: number;
  paidDate: string | Date;
  propertyName: string;
  unitNumber: string;
  dashboardUrl: string;
}): { subject: string; html: string } {
  const {
    landlordName,
    tenantName,
    amount,
    paidDate,
    propertyName,
    unitNumber,
    dashboardUrl,
  } = params;

  return {
    subject: `${tenantName} paid ${formatCurrency(amount)} — ${propertyName}`,
    html: wrapEmail({
      previewText: `${tenantName} just paid ${formatCurrency(amount)} for Unit ${unitNumber}`,
      heading: "Rent payment received",
      bodyHtml: `
        <p>Hi ${landlordName},</p>
        <p><strong>${tenantName}</strong> paid rent for ${propertyName}, Unit ${unitNumber}.</p>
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
      ctaLabel: "View Dashboard",
      ctaUrl: dashboardUrl,
    }),
  };
}
