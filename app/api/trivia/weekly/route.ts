import { parseAgeBand } from "@/lib/server/age-band";
import { resolveClientContext } from "@/lib/server/context";
import { ensureDb } from "@/lib/server/db";
import { jsonError, jsonOk } from "@/lib/server/http";
import { getWeeklyTrivia } from "@/lib/server/trivia-service";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const path = "/api/trivia/weekly";
  try {
    await ensureDb();
    const url = new URL(request.url);
    const context = resolveClientContext(url.searchParams, request.headers);
    const weekStartDate =
      url.searchParams.get("weekStartDate") ?? undefined;
    const ageBand = parseAgeBand(
      url.searchParams.get("ageBand") ?? url.searchParams.get("age"),
    );
    const trivia = await getWeeklyTrivia(context, weekStartDate, ageBand);
    return jsonOk(trivia);
  } catch (error) {
    return jsonError(error, path);
  }
}
