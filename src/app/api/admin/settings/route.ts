import { NextRequest } from "next/server";
import { getCompanySettingsAsync, saveCompanySettingsAsync } from "@/lib/db";
import {
  jsonResponse,
  mapZodFieldErrors,
  parseJsonBody,
  requireAdminSession,
} from "@/lib/http";
import {
  companySettingsSchema,
  sanitizeCompanySettings,
} from "@/lib/validators/admin";

export async function GET() {
  const auth = await requireAdminSession();
  if (!auth.ok) return auth.response;

  const settings = await getCompanySettingsAsync();
  return jsonResponse({ ok: true, settings }, 200);
}

export async function PUT(request: NextRequest) {
  const auth = await requireAdminSession();
  if (!auth.ok) return auth.response;

  const bodyResult = await parseJsonBody(request, 12 * 1024);
  if (!bodyResult.ok) return bodyResult.response;

  const parsed = companySettingsSchema.safeParse(
    sanitizeCompanySettings(bodyResult.data)
  );
  if (!parsed.success) {
    return jsonResponse(
      {
        ok: false,
        message: "Review highlighted settings fields.",
        fieldErrors: mapZodFieldErrors(parsed.error.issues),
      },
      400
    );
  }

  const saved = await saveCompanySettingsAsync(parsed.data);
  return jsonResponse({ ok: true, settings: saved }, 200);
}
