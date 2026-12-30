import { requirePermission } from "@/lib/server/auth/service";
import { getDailyVisits } from "@/lib/server/analytics-service";
import { ensureDb } from "@/lib/server/db";
import { jsonError, jsonOk } from "@/lib/server/http";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const path = "/api/admin/analytics/visits";
  try {
    await ensureDb();
    await requirePermission(request, "view_analytics");
    return jsonOk(await getDailyVisits(7));
  } catch (error) {
    return jsonError(error, path);
  }
}
