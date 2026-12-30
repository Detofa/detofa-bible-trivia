import { requirePermission } from "@/lib/server/auth/service";
import { listManagedUsers } from "@/lib/server/admin-user-service";
import { ensureDb } from "@/lib/server/db";
import { jsonError, jsonOk } from "@/lib/server/http";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const path = "/api/admin/users";
  try {
    await ensureDb();
    const actor = await requirePermission(request, "manage_subadmins");
    return jsonOk({ users: await listManagedUsers(actor) });
  } catch (error) {
    return jsonError(error, path);
  }
}
