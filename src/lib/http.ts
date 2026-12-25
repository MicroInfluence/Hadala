import crypto from "node:crypto";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import type { ZodIssue } from "zod";
import {
  ADMIN_SESSION_COOKIE,
  type AdminSessionPayload,
  verifyAdminSession,
} from "./auth.ts";
import { getRuntimeEnv } from "./cloudflare-env.ts";
import { findAdminUserByEmailAsync } from "./db.ts";
import { isAllowedRequestOrigin } from "./sanitize.ts";

const DEFAULT_MAX_BODY_BYTES = 16 * 1024;

export function jsonResponse(
  body: unknown,
  status: number,
  extraHeaders?: Record<string, string>
): NextResponse {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

export function extractClientIp(request: NextRequest): string {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;

  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (forwarded) return forwarded;

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  return "local";
}

export function hashIp(ip: string): string {
  return crypto.createHash("sha256").update(ip).digest("hex").slice(0, 24);
}

export async function checkSameOrigin(
  request: NextRequest
): Promise<NextResponse | null> {
  const requestHost =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const appUrl = await getRuntimeEnv("APP_URL");

  if (!isAllowedRequestOrigin(request.headers.get("origin"), requestHost, appUrl)) {
    return jsonResponse(
      { ok: false, message: "Cross-origin requests are not allowed." },
      403
    );
  }
  return null;
}

export async function parseJsonBody(
  request: NextRequest,
  maxBytes = DEFAULT_MAX_BODY_BYTES
): Promise<
  | { ok: true; data: Record<string, unknown> }
  | { ok: false; response: NextResponse }
> {
  const originError = await checkSameOrigin(request);
  if (originError) {
    return { ok: false, response: originError };
  }

  const contentType = (request.headers.get("content-type") ?? "").toLowerCase();
  if (!contentType.includes("application/json")) {
    return {
      ok: false,
      response: jsonResponse(
        { ok: false, message: "Content-Type must be application/json." },
        415
      ),
    };
  }

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
    return {
      ok: false,
      response: jsonResponse(
        { ok: false, message: "Request payload too large." },
        413
      ),
    };
  }

  const rawText = await request.text();
  if (Buffer.byteLength(rawText, "utf8") > maxBytes) {
    return {
      ok: false,
      response: jsonResponse(
        { ok: false, message: "Request payload too large." },
        413
      ),
    };
  }

  try {
    const parsed = JSON.parse(rawText) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {
        ok: false,
        response: jsonResponse(
          { ok: false, message: "Invalid JSON payload." },
          400
        ),
      };
    }
    return { ok: true, data: parsed as Record<string, unknown> };
  } catch {
    return {
      ok: false,
      response: jsonResponse(
        { ok: false, message: "Malformed JSON body." },
        400
      ),
    };
  }
}

export function mapZodFieldErrors(issues: ZodIssue[]): Record<string, string> {
  const map: Record<string, string> = {};
  for (const issue of issues) {
    const key = String(issue.path[0] ?? "form");
    if (!map[key]) {
      map[key] = issue.message;
    }
  }
  return map;
}

export async function getActiveAdminSession(): Promise<AdminSessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  const session = await verifyAdminSession(token);
  if (!session) return null;

  const user = await findAdminUserByEmailAsync(session.email);
  if (!user || user.id !== session.uid) return null;
  if (session.ver && session.ver !== user.updatedAt) return null;
  return session;
}

export async function requireAdminSession(): Promise<
  | { ok: true; session: AdminSessionPayload }
  | { ok: false; response: NextResponse }
> {
  const session = await getActiveAdminSession();
  if (!session) {
    return {
      ok: false,
      response: jsonResponse({ ok: false, message: "Authentication required." }, 401),
    };
  }
  return { ok: true, session };
}
