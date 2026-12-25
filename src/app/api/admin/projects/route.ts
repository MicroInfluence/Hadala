import { NextRequest } from "next/server";
import { createProjectAsync, listProjectsAsync } from "@/lib/db";
import {
  jsonResponse,
  mapZodFieldErrors,
  parseJsonBody,
  requireAdminSession,
} from "@/lib/http";
import {
  projectCreateSchema,
  sanitizeProjectPayload,
} from "@/lib/validators/admin";

export async function GET() {
  const auth = await requireAdminSession();
  if (!auth.ok) return auth.response;

  const projects = await listProjectsAsync();
  return jsonResponse({ ok: true, projects }, 200);
}

export async function POST(request: NextRequest) {
  const auth = await requireAdminSession();
  if (!auth.ok) return auth.response;

  const bodyResult = await parseJsonBody(request, 16 * 1024);
  if (!bodyResult.ok) return bodyResult.response;

  const parsed = projectCreateSchema.safeParse(
    sanitizeProjectPayload(bodyResult.data)
  );
  if (!parsed.success) {
    return jsonResponse(
      {
        ok: false,
        message: "Review project fields and try again.",
        fieldErrors: mapZodFieldErrors(parsed.error.issues),
      },
      400
    );
  }

  try {
    const created = await createProjectAsync({
      ...parsed.data,
      location: parsed.data.location || undefined,
    });
    return jsonResponse({ ok: true, project: created }, 201);
  } catch (error) {
    console.error("Project create error:", error);
    return jsonResponse(
      { ok: false, message: "Project ID already exists or could not be saved." },
      409
    );
  }
}
