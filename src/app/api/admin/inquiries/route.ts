import { NextRequest } from "next/server";
import { listRfqSubmissionsAsync } from "@/lib/db";
import { jsonResponse, requireAdminSession } from "@/lib/http";

export async function GET(request: NextRequest) {
  const auth = await requireAdminSession();
  if (!auth.ok) return auth.response;

  const status = request.nextUrl.searchParams.get("status") ?? undefined;
  const search = request.nextUrl.searchParams.get("search") ?? undefined;
  const data = await listRfqSubmissionsAsync({ status, search });
  return jsonResponse({ ok: true, ...data }, 200);
}
