import { getRuntimeEnv } from "./cloudflare-env.ts";
import { getServiceTitle } from "../data/services.ts";

export interface RfqEmailPayload {
  referenceCode: string;
  requestMode: string;
  contactName: string;
  organizationName: string;
  email: string;
  phone: string;
  serviceSlug: string;
  location: string;
  tenderReference: string;
  message: string;
  createdAt: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function sendResendEmail(params: {
  to: string[];
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<{ sent: boolean; skipped?: boolean }> {
  const apiKey = await getRuntimeEnv("RESEND_API_KEY");
  const fromEmail =
    (await getRuntimeEnv("RFQ_FROM_EMAIL")) ??
    "Hadala Procurement Desk <noreply@hadala.com.ng>";

  if (!apiKey) {
    return { sent: false, skipped: true };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: params.to,
        subject: params.subject,
        html: params.html,
        ...(params.replyTo ? { reply_to: params.replyTo } : {}),
      }),
      signal: AbortSignal.timeout(8_000),
    });
    return { sent: response.ok };
  } catch {
    return { sent: false };
  }
}

export async function sendRfqNotificationEmail(
  payload: RfqEmailPayload
): Promise<{ sent: boolean; skipped?: boolean }> {
  const notifyTo = (await getRuntimeEnv("RFQ_NOTIFY_EMAIL")) ?? "info@hadala.com.ng";
  const division = getServiceTitle(payload.serviceSlug);

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:620px;margin:0 auto;color:#091e28;border:1px solid #d9e4ea;">
      <div style="background:#091e28;padding:20px 24px;color:#ffffff;">
        <p style="margin:0;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#2990b3;">Hadala Nig Ltd • Procurement Desk</p>
        <h2 style="margin:8px 0 0;font-size:20px;">New Corporate Inquiry (${escapeHtml(payload.referenceCode)})</h2>
      </div>
      <div style="padding:24px;font-size:14px;line-height:1.6;">
        <table style="width:100%;border-collapse:collapse;margin-bottom:16px;">
          <tr><td style="padding:6px 0;color:#5c717c;width:150px;">Reference</td><td style="padding:6px 0;font-weight:bold;">${escapeHtml(payload.referenceCode)}</td></tr>
          <tr><td style="padding:6px 0;color:#5c717c;">Request Type</td><td style="padding:6px 0;text-transform:uppercase;">${escapeHtml(payload.requestMode)}</td></tr>
          <tr><td style="padding:6px 0;color:#5c717c;">Division</td><td style="padding:6px 0;">${escapeHtml(division)}</td></tr>
          <tr><td style="padding:6px 0;color:#5c717c;">Contact Name</td><td style="padding:6px 0;">${escapeHtml(payload.contactName)}</td></tr>
          ${payload.organizationName ? `<tr><td style="padding:6px 0;color:#5c717c;">Organization</td><td style="padding:6px 0;">${escapeHtml(payload.organizationName)}</td></tr>` : ""}
          <tr><td style="padding:6px 0;color:#5c717c;">Email</td><td style="padding:6px 0;">${escapeHtml(payload.email)}</td></tr>
          ${payload.phone ? `<tr><td style="padding:6px 0;color:#5c717c;">Phone</td><td style="padding:6px 0;">${escapeHtml(payload.phone)}</td></tr>` : ""}
          ${payload.location ? `<tr><td style="padding:6px 0;color:#5c717c;">Location</td><td style="padding:6px 0;">${escapeHtml(payload.location)}</td></tr>` : ""}
          ${payload.tenderReference ? `<tr><td style="padding:6px 0;color:#5c717c;">Tender Ref.</td><td style="padding:6px 0;">${escapeHtml(payload.tenderReference)}</td></tr>` : ""}
        </table>
        <div style="background:#f5f8fa;border-left:3px solid #0e6b8a;padding:14px 16px;">
          <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#5c717c;">Project Brief</p>
          <p style="margin:0;white-space:pre-wrap;">${escapeHtml(payload.message)}</p>
        </div>
      </div>
    </div>
  `;

  return sendResendEmail({
    to: [notifyTo],
    subject: `[${payload.referenceCode}] ${division} — ${payload.contactName}`,
    html,
    replyTo: payload.email,
  });
}

export async function sendRfqConfirmationEmail(
  payload: RfqEmailPayload
): Promise<{ sent: boolean; skipped?: boolean }> {
  const division = getServiceTitle(payload.serviceSlug);
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:620px;margin:0 auto;color:#091e28;border:1px solid #d9e4ea;">
      <div style="background:#091e28;padding:20px 24px;color:#ffffff;">
        <p style="margin:0;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#2990b3;">Hadala Nig Ltd</p>
        <h2 style="margin:8px 0 0;font-size:20px;">Inquiry Received</h2>
      </div>
      <div style="padding:24px;font-size:14px;line-height:1.6;">
        <p style="margin-top:0;">Dear ${escapeHtml(payload.contactName)},</p>
        <p>Thank you for contacting <strong>Hadala Nig Ltd</strong>. Your inquiry regarding <strong>${escapeHtml(division)}</strong> has been logged with our Abuja procurement and advisory desk.</p>
        <p style="background:#f5f8fa;padding:12px 16px;border:1px solid #d9e4ea;">
          <strong>Reference Code:</strong> ${escapeHtml(payload.referenceCode)}
        </p>
        <p>A member of our team will review your submission and respond using the contact details provided.</p>
        <p style="margin-bottom:0;color:#5c717c;font-size:12px;">Hadala Nig Ltd (formerly E.T.A Global Projects Ltd)<br/>Emab Plaza, Aminu Kano Crescent, Wuse 2, Abuja, FCT, Nigeria</p>
      </div>
    </div>
  `;

  return sendResendEmail({
    to: [payload.email],
    subject: `Hadala Nig Ltd — Inquiry Confirmation (${payload.referenceCode})`,
    html,
  });
}
