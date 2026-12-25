import { getRuntimeEnv } from "./cloudflare-env.ts";

export interface TurnstileVerifyParams {
  token: unknown;
  remoteIp?: string;
  expectedAction: string;
  secretOverride?: string;
  hostnamesOverride?: string;
}

export type TurnstileVerifyResult =
  | { ok: true }
  | { ok: false; reason: string };

interface SiteverifyApiResponse {
  success?: boolean;
  action?: string;
  hostname?: string;
  "error-codes"?: string[];
}

/**
 * Verifies a single-use Cloudflare Turnstile token server-side via Siteverify,
 * validating success, expected action, and expected frontend hostname allowlist.
 */
export async function verifyTurnstileToken(
  params: TurnstileVerifyParams
): Promise<TurnstileVerifyResult> {
  const { token, remoteIp, expectedAction, secretOverride, hostnamesOverride } =
    params;

  if (typeof token !== "string" || token.length === 0 || token.length > 2048) {
    return { ok: false, reason: "missing_or_invalid_token" };
  }

  const secret =
    secretOverride?.trim() || (await getRuntimeEnv("TURNSTILE_SECRET"));
  const rawHostnames =
    hostnamesOverride?.trim() || (await getRuntimeEnv("TURNSTILE_HOSTNAMES"));

  const expectedHostnames = new Set(
    (rawHostnames ?? "")
      .split(",")
      .map((host) => host.trim().toLowerCase())
      .filter(Boolean)
  );

  if (!secret || expectedHostnames.size === 0) {
    return { ok: false, reason: "turnstile_not_configured" };
  }

  try {
    const body = new URLSearchParams({
      secret,
      response: token,
      ...(remoteIp ? { remoteip: remoteIp } : {}),
    });

    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
        signal: AbortSignal.timeout(10_000),
      }
    );

    if (!response.ok) {
      return { ok: false, reason: `siteverify_http_${response.status}` };
    }

    const result = (await response.json()) as SiteverifyApiResponse;
    const hostname =
      typeof result.hostname === "string" ? result.hostname.toLowerCase() : "";

    if (
      result.success !== true ||
      result.action !== expectedAction ||
      !expectedHostnames.has(hostname)
    ) {
      return { ok: false, reason: "verification_failed" };
    }

    return { ok: true };
  } catch {
    return { ok: false, reason: "siteverify_error" };
  }
}
