import { NextRequest } from "next/server";
import {
  deleteRfqSubmissionAsync,
  updateRfqSubmissionAsync,
} from "@/lib/db";
import {
  checkSameOrigin,
  jsonResponse,
  mapZodFieldErrors,
  parseJsonBody,
  requireAdminSession,
} from "@/lib/http";
import {
  inquiryPatchSchema,
  sanitizeInquiryPatch,
} from "@/lib/validators/admin";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ referenceCode: string }> }
) {
  const auth = await requireAdminSession();
  if (!auth.ok) return auth.response;

  const bodyResult = await parseJsonBody(request, 12 * 1024);
  if (!bodyResult.ok) return bodyResult.response;

  const { referenceCode } = await context.params;
  if (!/^HDL-RFQ-\d{8}-[A-F0-9]{4}$/.test(referenceCode)) {
    return jsonResponse({ ok: false, message: "Invalid reference code." }, 400);
  }

  const parsed = inquiryPatchSchema.safeParse(sanitizeInquiryPatch(bodyResult.data));
  if (!parsed.success) {
    return jsonResponse(
      {
        ok: false,
        message: "Invalid inquiry update.",
        fieldErrors: mapZodFieldErrors(parsed.error.issues),
      },
      400
    );
  }

  const updated = await updateRfqSubmissionAsync(referenceCode, parsed.data);
  if (!updated) {
    return jsonResponse({ ok: false, message: "Inquiry not found." }, 404);
  }
  return jsonResponse({ ok: true, inquiry: updated }, 200);
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ referenceCode: string }> }
) {
  const auth = await requireAdminSession();
  if (!auth.ok) return auth.response;

  const originError = await checkSameOrigin(request);
  if (originError) return originError;

  const { referenceCode } = await context.params;
  if (!/^HDL-RFQ-\d{8}-[A-F0-9]{4}$/.test(referenceCode)) {
    return jsonResponse({ ok: false, message: "Invalid reference code." }, 400);
  }

  const deleted = await deleteRfqSubmissionAsync(referenceCode);
  if (!deleted) {
    return jsonResponse({ ok: false, message: "Inquiry not found." }, 404);
  }
  return jsonResponse({ ok: true }, 200);
}
