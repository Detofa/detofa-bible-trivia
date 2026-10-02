import { resolveClientContext } from "@/lib/server/context";
import { ensureDb } from "@/lib/server/db";
import { jsonError, jsonOk } from "@/lib/server/http";
import { listAvailableVerseDates } from "@/lib/server/verse-service";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const path = "/api/verses/dates";
  try {
    await ensureDb();
    const url = new URL(request.url);
    const context = resolveClientContext(url.searchParams, request.headers);
    const dates = await listAvailableVerseDates(context);
    return jsonOk({ dates });
  } catch (error) {
    return jsonError(error, path);
  }
}
