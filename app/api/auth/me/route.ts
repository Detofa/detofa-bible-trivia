import { getSessionUser } from "@/lib/server/auth/service";
import { ensureDb } from "@/lib/server/db";
import { jsonError, jsonOk } from "@/lib/server/http";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const path = "/api/auth/me";
  try {
    await ensureDb();
    const user = await getSessionUser(request);
    return jsonOk({ user });
  } catch (error) {
    return jsonError(error, path);
  }
}
