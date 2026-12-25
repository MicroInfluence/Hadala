import { randomBytes, timingSafeEqual } from "node:crypto";
import { getRuntimeEnv } from "./cloudflare-env.ts";

export const FORM_MIN_FILL_MS = 2500;
export const FORM_TOKEN_TTL_MS = 2 * 60 * 60 * 1000;

interface FormChallengePayload {
  iat: number;
  nonce: string;
}

export type VerifyFormChallengeResult =
  | { ok: true; nonce: string }
  | { ok: false; reason: "missing" | "invalid" | "too_fast" | "expired" };

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(input: string): Uint8Array | null {
  try {
    const padded =
      input.replace(/-/g, "+").replace(/_/g, "/") +
      "=".repeat((4 - (input.length % 4)) % 4);
    const binary = atob(padded);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      out[i] = binary.charCodeAt(i);
    }
    return out;
  } catch {
    return null;
  }
}

async function importHmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
}

async function resolveFormChallengeSecret(
  secretOverride?: string
): Promise<string> {
  const secret =
    secretOverride?.trim() || (await getRuntimeEnv("SESSION_SECRET"));
  if (secret && secret.length >= 16) {
    return `form-challenge:${secret}`;
  }
  if (process.env.NODE_ENV !== "production") {
    return "hadala-local-dev-form-challenge-secret";
  }
  throw new Error("SESSION_SECRET is not configured for form challenges.");
}

/**
 * Signs an HMAC-SHA256 anti-bot form challenge with issue timestamp and nonce.
 */
export async function signFormChallenge(
  nowMs = Date.now(),
  secretOverride?: string
): Promise<string> {
  const secret = await resolveFormChallengeSecret(secretOverride);
  const payload: FormChallengePayload = {
    iat: nowMs,
    nonce: randomBytes(12).toString("hex"),
  };
  const encodedPayload = toBase64Url(
    new TextEncoder().encode(JSON.stringify(payload))
  );
  const hmacKey = await importHmacKey(secret);
  const sigBuf = await crypto.subtle.sign(
    "HMAC",
    hmacKey,
    new TextEncoder().encode(encodedPayload)
  );
  const encodedSig = toBase64Url(new Uint8Array(sigBuf));
  return `${encodedPayload}.${encodedSig}`;
}

/**
 * Verifies a signed contact form challenge, enforcing minimum human fill time and expiry.
 */
export async function verifyFormChallenge(
  token: string | undefined,
  opts: {
    nowMs?: number;
    minFillMs?: number;
    maxAgeMs?: number;
    secretOverride?: string;
  } = {}
): Promise<VerifyFormChallengeResult> {
  if (!token || typeof token !== "string") {
    return { ok: false, reason: "missing" };
  }
  const trimmed = token.trim();
  if (!trimmed) {
    return { ok: false, reason: "missing" };
  }

  const parts = trimmed.split(".");
  if (parts.length !== 2) {
    return { ok: false, reason: "invalid" };
  }

  const [encodedPayload, encodedSig] = parts;
  const payloadBytes = fromBase64Url(encodedPayload);
  const sigBytes = fromBase64Url(encodedSig);
  if (!payloadBytes || !sigBytes) {
    return { ok: false, reason: "invalid" };
  }

  let secret: string;
  try {
    secret = await resolveFormChallengeSecret(opts.secretOverride);
  } catch {
    return { ok: false, reason: "invalid" };
  }

  const hmacKey = await importHmacKey(secret);
  const expectedSigBuf = await crypto.subtle.sign(
    "HMAC",
    hmacKey,
    new TextEncoder().encode(encodedPayload)
  );
  const expectedSigBytes = new Uint8Array(expectedSigBuf);
  if (sigBytes.length !== expectedSigBytes.length) {
    return { ok: false, reason: "invalid" };
  }
  if (!timingSafeEqual(Buffer.from(sigBytes), Buffer.from(expectedSigBytes))) {
    return { ok: false, reason: "invalid" };
  }

  try {
    const parsed = JSON.parse(
      new TextDecoder().decode(payloadBytes)
    ) as FormChallengePayload;
    if (
      typeof parsed.iat !== "number" ||
      !Number.isFinite(parsed.iat) ||
      typeof parsed.nonce !== "string" ||
      parsed.nonce.length < 8
    ) {
      return { ok: false, reason: "invalid" };
    }

    const nowMs = opts.nowMs ?? Date.now();
    const minFillMs = opts.minFillMs ?? FORM_MIN_FILL_MS;
    const maxAgeMs = opts.maxAgeMs ?? FORM_TOKEN_TTL_MS;
    const elapsed = nowMs - parsed.iat;

    if (elapsed < 0 || elapsed > maxAgeMs) {
      return { ok: false, reason: "expired" };
    }
    if (elapsed < minFillMs) {
      return { ok: false, reason: "too_fast" };
    }

    return { ok: true, nonce: parsed.nonce };
  } catch {
    return { ok: false, reason: "invalid" };
  }
}
