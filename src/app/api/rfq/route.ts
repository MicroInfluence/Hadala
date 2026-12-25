import { NextRequest } from "next/server";
import { getRuntimeEnv } from "@/lib/cloudflare-env";
import { checkRateLimitAsync, insertRfqSubmissionAsync } from "@/lib/db";
import {
  sendRfqConfirmationEmail,
  sendRfqNotificationEmail,
} from "@/lib/email";
import { FORM_TOKEN_TTL_MS, verifyFormChallenge } from "@/lib/form-token";
import {
  extractClientIp,
  hashIp,
  jsonResponse,
  mapZodFieldErrors,
  parseJsonBody,
} from "@/lib/http";
import { verifyTurnstileToken } from "@/lib/turnstile";
import {
  generateRfqReference,
  rfqSchema,
  sanitizeRfqPayload,
} from "@/lib/validators/rfq";

export async function POST(request: NextRequest) {
  try {
    const fetchSite = (request.headers.get("sec-fetch-site") ?? "").toLowerCase();
    if (fetchSite === "cross-site") {
      return jsonResponse(
        { ok: false, message: "Cross-site form submissions are not allowed." },
        403
      );
    }

    const bodyResult = await parseJsonBody(request);
    if (!bodyResult.ok) return bodyResult.response;

    const clientIp = extractClientIp(request);
    const rate = await checkRateLimitAsync(`rfq:${clientIp}`, 5, 15 * 60 * 1000);
    if (!rate.allowed) {
      return jsonResponse(
        {
          ok: false,
          message: "Too many inquiries submitted. Please wait before trying again.",
        },
        429,
        { "Retry-After": String(rate.retryAfterSeconds) }
      );
    }

    const sanitized = sanitizeRfqPayload(bodyResult.data);

    // Reject automated submissions that fill the hidden honeypot field.
    if (sanitized.companyWebsite.length > 0) {
      return jsonResponse({ ok: false, message: "Submission rejected." }, 400);
    }

    const rawToken =
      typeof bodyResult.data.formToken === "string"
        ? bodyResult.data.formToken.trim()
        : "";
    const challenge = await verifyFormChallenge(rawToken);
    if (!challenge.ok) {
      if (challenge.reason === "too_fast") {
        return jsonResponse(
          {
            ok: false,
            message: "Please take a moment to review your inquiry before sending.",
          },
          400
        );
      }
      return jsonResponse(
        {
          ok: false,
          code: "CHALLENGE_EXPIRED",
          message: "Security check expired. Refresh the page and try again.",
        },
        403
      );
    }

    // Enforce Cloudflare Turnstile whenever configured in environment.
    const turnstileSecret = await getRuntimeEnv("TURNSTILE_SECRET");
    if (turnstileSecret) {
      const turnstile = await verifyTurnstileToken({
        token: bodyResult.data["cf-turnstile-response"],
        remoteIp: clientIp === "local" ? undefined : clientIp,
        expectedAction: "contact",
      });
      if (!turnstile.ok) {
        return jsonResponse(
          {
            ok: false,
            message:
              "Human verification failed. Complete the security check and try again.",
          },
          403
        );
      }
    }

    const nonceUse = await checkRateLimitAsync(
      `rfq-nonce:${challenge.nonce}`,
      1,
      FORM_TOKEN_TTL_MS
    );
    if (!nonceUse.allowed) {
      return jsonResponse(
        {
          ok: false,
          code: "CHALLENGE_EXPIRED",
          message: "Form token already used. Refresh and try again.",
        },
        403
      );
    }

    const parsed = rfqSchema.safeParse(sanitized);
    if (!parsed.success) {
      return jsonResponse(
        {
          ok: false,
          message: "Please review the highlighted fields and try again.",
          fieldErrors: mapZodFieldErrors(parsed.error.issues),
        },
        400
      );
    }

    const data = parsed.data;

    const emailRate = await checkRateLimitAsync(
      `rfq-email:${data.email}`,
      3,
      15 * 60 * 1000
    );
    if (!emailRate.allowed) {
      return jsonResponse(
        {
          ok: false,
          message: "Too many inquiries for this email. Please wait before trying again.",
        },
        429,
        { "Retry-After": String(emailRate.retryAfterSeconds) }
      );
    }

    const normalizedBrief = data.message.toLowerCase().replace(/\s+/g, " ").trim();
    const dupHash = hashIp(`${data.email}:${normalizedBrief}`);
    const dupRate = await checkRateLimitAsync(
      `rfq-dup:${dupHash}`,
      1,
      10 * 60 * 1000
    );
    if (!dupRate.allowed) {
      return jsonResponse(
        {
          ok: false,
          message: "Duplicate inquiry already received. Please wait before sending again.",
        },
        429,
        { "Retry-After": String(dupRate.retryAfterSeconds) }
      );
    }

    const referenceCode = generateRfqReference();
    const createdAt = new Date().toISOString();

    await insertRfqSubmissionAsync({
      referenceCode,
      requestMode: data.requestMode,
      tenderReference: data.tenderReference,
      tenderDeadline: "",
      contactName: data.name,
      organizationName: data.organization,
      clientType: data.requestMode,
      email: data.email,
      phone: data.phone,
      serviceSlug: data.subject,
      projectLocation: data.location,
      estimatedTimeline: "",
      budgetBand: "",
      serviceSpecsJson: "{}",
      projectBrief: data.message,
      clientIpHash: hashIp(clientIp),
      createdAt,
    });

    const emailPayload = {
      referenceCode,
      requestMode: data.requestMode,
      contactName: data.name,
      organizationName: data.organization,
      email: data.email,
      phone: data.phone,
      serviceSlug: data.subject,
      location: data.location,
      tenderReference: data.tenderReference,
      message: data.message,
      createdAt,
    };

    await Promise.allSettled([
      sendRfqNotificationEmail(emailPayload),
      sendRfqConfirmationEmail(emailPayload),
    ]);

    return jsonResponse(
      {
        ok: true,
        referenceCode,
        message: "Your inquiry has been logged with our Abuja desk.",
      },
      201
    );
  } catch (error) {
    console.error("RFQ submission error:", error);
    return jsonResponse(
      {
        ok: false,
        message: "Unable to process your inquiry right now. Please try again shortly.",
      },
      500
    );
  }
}
