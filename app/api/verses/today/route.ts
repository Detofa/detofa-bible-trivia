import { resolveClientContext } from "@/lib/server/context";
import { ensureDb } from "@/lib/server/db";
import { getUserId, jsonError, jsonOk } from "@/lib/server/http";
import { getDailyVerseWithReadings } from "@/lib/server/verse-service";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const path = "/api/verses/today";
  try {
    await ensureDb();
    const url = new URL(request.url);
    const context = resolveClientContext(url.searchParams, request.headers);
    const date = url.searchParams.get("date") ?? undefined;
    const verse = await getDailyVerseWithReadings(
      context,
      date,
      getUserId(request),
    );
    return jsonOk(verse);
  } catch (error) {
    return jsonError(error, path);
  }
}
