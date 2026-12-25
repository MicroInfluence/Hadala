import { NextRequest } from "next/server";
import { ADMIN_SESSION_COOKIE, buildSessionCookieOptions } from "@/lib/auth";
import { checkSameOrigin, jsonResponse } from "@/lib/http";

export async function POST(request: NextRequest) {
  const originError = await checkSameOrigin(request);
  if (originError) return originError;

  const response = jsonResponse({ ok: true }, 200);
  response.cookies.set(ADMIN_SESSION_COOKIE, "", {
    ...buildSessionCookieOptions(0),
    maxAge: 0,
  });
  return response;
}
