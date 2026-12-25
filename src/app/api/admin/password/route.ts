import { NextRequest } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  buildSessionCookieOptions,
  hashPassword,
  signAdminSession,
  verifyPassword,
} from "@/lib/auth";
import {
  checkRateLimitAsync,
  findAdminUserByEmailAsync,
  updateAdminPasswordAsync,
} from "@/lib/db";
import {
  extractClientIp,
  jsonResponse,
  mapZodFieldErrors,
  parseJsonBody,
  requireAdminSession,
} from "@/lib/http";
import { adminPasswordChangeSchema } from "@/lib/validators/admin";

export async function POST(request: NextRequest) {
  const auth = await requireAdminSession();
  if (!auth.ok) return auth.response;

  const bodyResult = await parseJsonBody(request, 8 * 1024);
  if (!bodyResult.ok) return bodyResult.response;

  const ip = extractClientIp(request);
  const rate = await checkRateLimitAsync(
    `admin-pw:${auth.session.uid}:${ip}`,
    5,
    15 * 60 * 1000
  );
  if (!rate.allowed) {
    return jsonResponse(
      { ok: false, message: "Too many password change attempts. Wait and retry." },
      429,
      { "Retry-After": String(rate.retryAfterSeconds) }
    );
  }

  const parsed = adminPasswordChangeSchema.safeParse({
    currentPassword:
      typeof bodyResult.data.currentPassword === "string"
        ? bodyResult.data.currentPassword
        : "",
    newPassword:
      typeof bodyResult.data.newPassword === "string"
        ? bodyResult.data.newPassword
        : "",
  });

  if (!parsed.success) {
    return jsonResponse(
      {
        ok: false,
        message: "Review password requirements and try again.",
        fieldErrors: mapZodFieldErrors(parsed.error.issues),
      },
      400
    );
  }

  const user = await findAdminUserByEmailAsync(auth.session.email);
  if (!user) {
    return jsonResponse({ ok: false, message: "Account not found." }, 404);
  }

  const valid = await verifyPassword(parsed.data.currentPassword, user.passwordHash);
  if (!valid) {
    return jsonResponse(
      { ok: false, message: "Current password is incorrect." },
      400
    );
  }

  const newHash = await hashPassword(parsed.data.newPassword);
  await updateAdminPasswordAsync(user.id, newHash);
  const updated = await findAdminUserByEmailAsync(auth.session.email);

  const freshToken = await signAdminSession({
    uid: user.id,
    email: user.email,
    name: user.fullName,
    role: user.role,
    ver: updated?.updatedAt,
  });

  const response = jsonResponse({ ok: true, message: "Password updated." }, 200);
  response.cookies.set(
    ADMIN_SESSION_COOKIE,
    freshToken,
    buildSessionCookieOptions()
  );
  return response;
}
