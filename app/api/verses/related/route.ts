import { resolveClientContext } from "@/lib/server/context";
import { ensureDb } from "@/lib/server/db";
import { jsonError, jsonOk } from "@/lib/server/http";
import { getRelatedVerses } from "@/lib/server/related-verses/service";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const path = "/api/verses/related";
  try {
    await ensureDb();
    const url = new URL(request.url);
    const context = resolveClientContext(url.searchParams, request.headers);
    const related = await getRelatedVerses(context, {
      reference: url.searchParams.get("reference") ?? undefined,
      date: url.searchParams.get("date") ?? undefined,
    });
    return jsonOk(related);
  } catch (error) {
    return jsonError(error, path);
  }
}
