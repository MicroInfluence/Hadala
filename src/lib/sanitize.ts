const UNSAFE_CONTROL_CHARS_SINGLE = /[\u0000-\u001F\u007F]/g;
const UNSAFE_CONTROL_CHARS_MULTI = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;

/**
 * Removes NUL bytes and unsafe control characters for single-line text inputs.
 */
export function sanitizeSingleLine(input: unknown, maxLength: number): string {
  if (typeof input !== "string") return "";
  return input
    .replace(UNSAFE_CONTROL_CHARS_SINGLE, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

/**
 * Removes NUL bytes and unsafe control characters while preserving safe line breaks.
 */
export function sanitizeMultiline(input: unknown, maxLength: number): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/\r\n/g, "\n")
    .replace(UNSAFE_CONTROL_CHARS_MULTI, "")
    .trim()
    .slice(0, maxLength);
}

/**
 * Normalizes email addresses cleanly (lowercased, trimmed, capped at 254 chars).
 */
export function normalizeEmail(input: unknown): string {
  return sanitizeSingleLine(input, 254).toLowerCase();
}

/**
 * Normalizes phone strings, keeping digits, leading +, spaces, parentheses, and hyphens.
 */
export function normalizePhone(input: unknown): string {
  const cleaned = sanitizeSingleLine(input, 32).replace(/[^0-9+\-\s()]/g, "");
  return cleaned.trim().slice(0, 24);
}

/**
 * Validates stored or outbound media/link URLs against a safe scheme allowlist.
 */
export function isSafeUrl(url: string): boolean {
  if (!url) return false;
  if (url.startsWith("/images/") || url.startsWith("/api/media/")) {
    return !url.includes("..");
  }
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Validates that browser Origin matches the active request host or configured APP_URL.
 */
export function isAllowedRequestOrigin(
  originHeader: string | null,
  hostHeader: string | null,
  appUrl?: string
): boolean {
  if (!originHeader) return true;

  let parsedOrigin: URL;
  try {
    parsedOrigin = new URL(originHeader);
  } catch {
    return false;
  }

  if (parsedOrigin.protocol !== "http:" && parsedOrigin.protocol !== "https:") {
    return false;
  }

  const allowedHosts = new Set<string>();
  const normalizedHost = hostHeader?.trim().toLowerCase();
  if (normalizedHost) {
    allowedHosts.add(normalizedHost);
  }

  if (appUrl) {
    try {
      allowedHosts.add(new URL(appUrl).host.toLowerCase());
    } catch {
      // Ignore malformed APP_URL fallback
    }
  }

  if (allowedHosts.size === 0) return false;
  return allowedHosts.has(parsedOrigin.host.toLowerCase());
}
