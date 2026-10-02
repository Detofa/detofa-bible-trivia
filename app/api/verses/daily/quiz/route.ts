import { parseAgeBand } from "@/lib/server/age-band";
import { resolveClientContext } from "@/lib/server/context";
import { ensureDb } from "@/lib/server/db";
import { jsonError, jsonOk } from "@/lib/server/http";
import { getDailyQuiz } from "@/lib/server/verse-service";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const path = "/api/verses/daily/quiz";
  try {
    await ensureDb();
    const url = new URL(request.url);
    const context = resolveClientContext(url.searchParams, request.headers);
    const date = url.searchParams.get("date") ?? undefined;
    const ageBand = parseAgeBand(
      url.searchParams.get("ageBand") ?? url.searchParams.get("age"),
    );
    const quiz = await getDailyQuiz(context, date, ageBand);
    return jsonOk(quiz);
  } catch (error) {
    return jsonError(error, path);
  }
}
