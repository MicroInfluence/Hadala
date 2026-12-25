import { NextRequest } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  buildSessionCookieOptions,
  hashPassword,
  signAdminSession,
  verifyPassword,
} from "@/lib/auth";
import { getRuntimeEnv } from "@/lib/cloudflare-env";
import {
  checkRateLimitAsync,
  countAdminUsersAsync,
  createAdminUserAsync,
  findAdminUserByEmailAsync,
} from "@/lib/db";
import {
  extractClientIp,
  jsonResponse,
  mapZodFieldErrors,
  parseJsonBody,
} from "@/lib/http";
import { adminLoginSchema, sanitizeAdminLogin } from "@/lib/validators/admin";

export async function POST(request: NextRequest) {
  try {
    const bodyResult = await parseJsonBody(request, 8 * 1024);
    if (!bodyResult.ok) return bodyResult.response;

    const ip = extractClientIp(request);
    const ipRate = await checkRateLimitAsync(
      `admin-login-ip:${ip}`,
      10,
      15 * 60 * 1000
    );
    if (!ipRate.allowed) {
      return jsonResponse(
        { ok: false, message: "Too many sign-in attempts. Please wait and try again." },
        429,
        { "Retry-After": String(ipRate.retryAfterSeconds) }
      );
    }

    const sanitized = sanitizeAdminLogin(bodyResult.data);
    const parsed = adminLoginSchema.safeParse(sanitized);
    if (!parsed.success) {
      return jsonResponse(
        {
          ok: false,
          message: "Enter a valid email and password.",
          fieldErrors: mapZodFieldErrors(parsed.error.issues),
        },
        400
      );
    }

    const emailRate = await checkRateLimitAsync(
      `admin-login:${ip}:${parsed.data.email}`,
      5,
      15 * 60 * 1000
    );
    if (!emailRate.allowed) {
      return jsonResponse(
        { ok: false, message: "Too many sign-in attempts for this account." },
        429,
        { "Retry-After": String(emailRate.retryAfterSeconds) }
      );
    }

    // Optional first-run bootstrap from Wrangler secrets / env when admin_users is empty.
    const adminCount = await countAdminUsersAsync();
    if (adminCount === 0) {
      const bootEmail = (await getRuntimeEnv("ADMIN_BOOTSTRAP_EMAIL"))?.toLowerCase();
      const bootPass = await getRuntimeEnv("ADMIN_BOOTSTRAP_PASSWORD");
      if (
        bootEmail &&
        bootPass &&
        bootPass.length >= 10 &&
        parsed.data.email === bootEmail &&
        parsed.data.password === bootPass
      ) {
        const hash = await hashPassword(bootPass);
        await createAdminUserAsync({
          email: bootEmail,
          fullName: "Hadala Administrator",
          role: "admin",
          passwordHash: hash,
        });
      }
    }

    const user = await findAdminUserByEmailAsync(parsed.data.email);
    if (!user) {
      return jsonResponse(
        { ok: false, message: "Invalid email or password." },
        401
      );
    }

    const valid = await verifyPassword(parsed.data.password, user.passwordHash);
    if (!valid) {
      return jsonResponse(
        { ok: false, message: "Invalid email or password." },
        401
      );
    }

    const token = await signAdminSession({
      uid: user.id,
      email: user.email,
      name: user.fullName,
      role: user.role,
      ver: user.updatedAt,
    });

    const response = jsonResponse(
      {
        ok: true,
        user: {
          email: user.email,
          name: user.fullName,
          role: user.role,
        },
      },
      200
    );
    response.cookies.set(ADMIN_SESSION_COOKIE, token, buildSessionCookieOptions());
    return response;
  } catch (error) {
    console.error("Admin login error:", error);
    return jsonResponse(
      { ok: false, message: "Sign-in unavailable. Check server configuration." },
      500
    );
  }
}
