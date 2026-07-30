// Table-based layout is intentional — email clients (especially Outlook)
// don't reliably support flexbox/grid, so every template below composes
// through this wrapper rather than using the app's normal Tailwind classes.

const BRAND_NAVY = "#022448";
const SURFACE = "#f4f5f7";

export function wrapEmail(params: {
  previewText: string;
  heading: string;
  bodyHtml: string;
  ctaLabel?: string;
  ctaUrl?: string;
}): string {
  const { previewText, heading, bodyHtml, ctaLabel, ctaUrl } = params;

  const ctaBlock =
    ctaLabel && ctaUrl
      ? `
    <tr>
      <td align="center" style="padding: 24px 0 8px;">
        <a href="${ctaUrl}" style="background-color:${BRAND_NAVY}; color:#ffffff; text-decoration:none; font-weight:600; font-size:14px; padding:12px 28px; border-radius:8px; display:inline-block;">
          ${ctaLabel}
        </a>
      </td>
    </tr>`
      : "";

  return `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${heading}</title>
  </head>
  <body style="margin:0; padding:0; background-color:${SURFACE}; font-family: -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif;">
    <div style="display:none; max-height:0; overflow:hidden;">${previewText}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:${SURFACE}; padding: 32px 0;">
      <tr>
        <td align="center">
          <table role="presentation" width="480" cellpadding="0" cellspacing="0" style="background-color:#ffffff; border-radius:12px; overflow:hidden;">
            <tr>
              <td style="background-color:${BRAND_NAVY}; padding:20px 32px;">
                <span style="color:#ffffff; font-size:18px; font-weight:800; letter-spacing:-0.02em;">Keystead</span>
              </td>
            </tr>
            <tr>
              <td style="padding:32px;">
                <h1 style="margin:0 0 16px; font-size:20px; color:${BRAND_NAVY}; font-weight:700;">${heading}</h1>
                <div style="font-size:14px; line-height:1.6; color:#3a3f4b;">${bodyHtml}</div>
              </td>
            </tr>
            ${ctaBlock}
            <tr>
              <td style="padding: 8px 32px 28px;">
                <p style="margin:0; font-size:12px; color:#9297a3;">
                  Keystead · This is an automated message, please don't reply directly.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
}

export function formatDate(iso: string | Date) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
