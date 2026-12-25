import { NextRequest } from "next/server";
import { deleteProjectAsync, updateProjectAsync } from "@/lib/db";
import {
  checkSameOrigin,
  jsonResponse,
  mapZodFieldErrors,
  parseJsonBody,
  requireAdminSession,
} from "@/lib/http";
import {
  projectUpdateSchema,
  sanitizeProjectPayload,
} from "@/lib/validators/admin";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminSession();
  if (!auth.ok) return auth.response;

  const bodyResult = await parseJsonBody(request, 16 * 1024);
  if (!bodyResult.ok) return bodyResult.response;

  const { id } = await context.params;
  if (!/^[a-z0-9-]{3,80}$/.test(id)) {
    return jsonResponse({ ok: false, message: "Invalid project ID." }, 400);
  }

  const sanitized = sanitizeProjectPayload({ ...bodyResult.data, id });
  const patchInput: Record<string, unknown> = {};
  for (const key of Object.keys(bodyResult.data)) {
    if (key !== "id" && key in sanitized) {
      patchInput[key] = (sanitized as Record<string, unknown>)[key];
    }
  }

  const parsed = projectUpdateSchema.safeParse(patchInput);
  if (!parsed.success) {
    return jsonResponse(
      {
        ok: false,
        message: "Invalid project update.",
        fieldErrors: mapZodFieldErrors(parsed.error.issues),
      },
      400
    );
  }

  const updated = await updateProjectAsync(id, parsed.data);
  if (!updated) {
    return jsonResponse({ ok: false, message: "Project not found." }, 404);
  }
  return jsonResponse({ ok: true, project: updated }, 200);
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminSession();
  if (!auth.ok) return auth.response;

  const originError = await checkSameOrigin(request);
  if (originError) return originError;

  const { id } = await context.params;
  if (!/^[a-z0-9-]{3,80}$/.test(id)) {
    return jsonResponse({ ok: false, message: "Invalid project ID." }, 400);
  }

  const deleted = await deleteProjectAsync(id);
  if (!deleted) {
    return jsonResponse({ ok: false, message: "Project not found." }, 404);
  }
  return jsonResponse({ ok: true }, 200);
}
