// .tsx extension kept to match the checklist's file path, even though this
// module contains no JSX — plain functions returning HTML strings, same
// approach as pdfService.ts. No React/React Email dependency was added
// since the backend has no React in its dependency tree at all (checked
// package.json), and pulling one in just for 5 templates isn't worth the
// build-tooling overhead for a plain Express/ts-node backend.
import { wrapEmail } from "./_shared";

export function tenantInviteEmail(params: {
  tenantName: string;
  propertyName: string;
  unitNumber: string;
  acceptUrl: string;
}): { subject: string; html: string } {
  const { tenantName, propertyName, unitNumber, acceptUrl } = params;

  return {
    subject: `You've been invited to ${propertyName}`,
    html: wrapEmail({
      previewText: `${propertyName}, Unit ${unitNumber} — accept your Keystead invite`,
      heading: "You're invited",
      bodyHtml: `
        <p>Hi ${tenantName},</p>
        <p>You've been invited to set up your tenant account for <strong>${propertyName}</strong>, Unit ${unitNumber}. Once you accept, you'll be able to view your lease, make rent payments, and submit maintenance requests online.</p>
      `,
      ctaLabel: "Accept Invite",
      ctaUrl: acceptUrl,
    }),
  };
}
