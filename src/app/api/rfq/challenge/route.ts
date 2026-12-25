import { NextRequest } from "next/server";
import { getRuntimeEnv } from "@/lib/cloudflare-env";
import { signFormChallenge } from "@/lib/form-token";
import { checkSameOrigin, jsonResponse } from "@/lib/http";

export async function GET(request: NextRequest) {
  try {
    const originError = await checkSameOrigin(request);
    if (originError) return originError;

    const formToken = await signFormChallenge();
    const turnstileSiteKey = (await getRuntimeEnv("TURNSTILE_SITE_KEY")) ?? "";

    return jsonResponse(
      {
        ok: true,
        formToken,
        turnstileSiteKey,
      },
      200
    );
  } catch (error) {
    console.error("Form challenge error:", error);
    return jsonResponse(
      {
        ok: false,
        message: "Security challenge unavailable.",
      },
      500
    );
  }
}
