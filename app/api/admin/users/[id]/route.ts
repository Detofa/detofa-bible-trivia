import { requirePermission } from "@/lib/server/auth/service";
import { updateManagedUser } from "@/lib/server/admin-user-service";
import { ensureDb } from "@/lib/server/db";
import { jsonError, jsonOk } from "@/lib/server/http";

export const runtime = "nodejs";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const path = "/api/admin/users/:id";
  try {
    await ensureDb();
    const actor = await requirePermission(request, "manage_subadmins");
    const { id } = await context.params;
    const body = (await request.json()) as {
      role?: unknown;
      permissions?: unknown;
    };
    const user = await updateManagedUser({
      actor,
      userId: id,
      role: body.role,
      permissions: body.permissions,
    });
    return jsonOk({ user });
  } catch (error) {
    return jsonError(error, path);
  }
}
