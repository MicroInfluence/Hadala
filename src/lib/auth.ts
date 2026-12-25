import { timingSafeEqual } from "node:crypto";
import { getRuntimeEnv } from "./cloudflare-env.ts";

export const ADMIN_SESSION_COOKIE = "hadala_admin_session";
const PBKDF2_ITERATIONS = 100_000;
const DEFAULT_SESSION_TTL_SECONDS = 60 * 60 * 8;

export interface AdminSessionPayload {
  uid: number;
  email: string;
  name: string;
  role: string;
  exp: number;
  ver?: string;
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function hexToBytes(hex: string): Uint8Array | null {
  if (!/^[0-9a-f]+$/i.test(hex) || hex.length % 2 !== 0) return null;
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i += 1) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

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

async function derivePbkdf2Bits(
  password: string,
  salt: Uint8Array,
  iterations: number
): Promise<Uint8Array> {
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: salt.buffer as ArrayBuffer,
      iterations,
      hash: "SHA-256",
    },
    keyMaterial,
    256
  );
  return new Uint8Array(bits);
}

/**
 * Hashes an admin password using WebCrypto PBKDF2-SHA256 with a 16-byte random salt.
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = new Uint8Array(16);
  crypto.getRandomValues(salt);
  const derived = await derivePbkdf2Bits(password, salt, PBKDF2_ITERATIONS);
  return `pbkdf2_sha256$${PBKDF2_ITERATIONS}$${bytesToHex(salt)}$${bytesToHex(derived)}`;
}

/**
 * Verifies a password against a stored PBKDF2-SHA256 hash using constant-time comparison.
 */
export async function verifyPassword(
  password: string,
  storedHash: string
): Promise<boolean> {
  const parts = storedHash.split("$");
  if (parts.length !== 4 || parts[0] !== "pbkdf2_sha256") return false;

  const iterations = Number(parts[1]);
  if (!Number.isInteger(iterations) || iterations < 10_000 || iterations > 500_000) {
    return false;
  }

  const salt = hexToBytes(parts[2]);
  const expected = hexToBytes(parts[3]);
  if (!salt || !expected || expected.length !== 32) return false;

  const actual = await derivePbkdf2Bits(password, salt, iterations);
  return timingSafeEqual(Buffer.from(actual), Buffer.from(expected));
}

async function importHmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

async function resolveSessionSecret(secretOverride?: string): Promise<string> {
  const secret = secretOverride?.trim() || (await getRuntimeEnv("SESSION_SECRET"));
  if (!secret || secret.length < 16) {
    throw new Error("SESSION_SECRET is not configured.");
  }
  return secret;
}

/**
 * Signs an admin session payload with HMAC-SHA256 using runtime SESSION_SECRET.
 */
export async function signAdminSession(
  payload: Omit<AdminSessionPayload, "exp">,
  ttlSeconds = DEFAULT_SESSION_TTL_SECONDS,
  secretOverride?: string
): Promise<string> {
  const secret = await resolveSessionSecret(secretOverride);
  const exp = Math.floor(Date.now() / 1000) + ttlSeconds;
  const fullPayload: AdminSessionPayload = { ...payload, exp };

  const encodedPayload = toBase64Url(
    new TextEncoder().encode(JSON.stringify(fullPayload))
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
 * Verifies an HMAC-SHA256 admin session token and checks expiration cleanly.
 */
export async function verifyAdminSession(
  token: string | undefined,
  secretOverride?: string,
  nowEpochSeconds = Math.floor(Date.now() / 1000)
): Promise<AdminSessionPayload | null> {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encodedPayload, encodedSig] = parts;
  const sigBytes = fromBase64Url(encodedSig);
  const payloadBytes = fromBase64Url(encodedPayload);
  if (!sigBytes || !payloadBytes) return null;

  let secret: string;
  try {
    secret = await resolveSessionSecret(secretOverride);
  } catch {
    return null;
  }

  const hmacKey = await importHmacKey(secret);
  const expectedSigBuf = await crypto.subtle.sign(
    "HMAC",
    hmacKey,
    new TextEncoder().encode(encodedPayload)
  );
  const expectedSigBytes = new Uint8Array(expectedSigBuf);
  if (sigBytes.length !== expectedSigBytes.length) return null;
  if (!timingSafeEqual(Buffer.from(sigBytes), Buffer.from(expectedSigBytes))) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      new TextDecoder().decode(payloadBytes)
    ) as AdminSessionPayload;
    if (
      typeof parsed.uid !== "number" ||
      typeof parsed.email !== "string" ||
      typeof parsed.name !== "string" ||
      typeof parsed.role !== "string" ||
      typeof parsed.exp !== "number" ||
      (parsed.ver !== undefined && typeof parsed.ver !== "string")
    ) {
      return null;
    }
    if (parsed.exp <= nowEpochSeconds) return null;
    return parsed;
  } catch {
    return null;
  }
}

/**
 * Builds strict HttpOnly cookie attributes for admin session cookies.
 */
export function buildSessionCookieOptions(maxAgeSeconds = DEFAULT_SESSION_TTL_SECONDS) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    path: "/",
    maxAge: maxAgeSeconds,
  };
}
