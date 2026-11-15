import { parseAgeBand } from "@/lib/server/age-band";
import { getBibleTrivia } from "@/lib/server/bible-trivia-service";
import { resolveClientContext } from "@/lib/server/context";
import { ensureDb } from "@/lib/server/db";
import { jsonError, jsonOk } from "@/lib/server/http";
import { BIBLE_TRIVIA_SESSION_SIZE } from "@/lib/server/quiz-constants";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const path = "/api/trivia/bible";
  try {
    await ensureDb();
    const url = new URL(request.url);
    const context = resolveClientContext(url.searchParams, request.headers);
    const ageBand = parseAgeBand(
      url.searchParams.get("ageBand") ?? url.searchParams.get("age"),
    );
    const rawLimit = url.searchParams.get("limit");
    const parsedLimit = rawLimit ? Number.parseInt(rawLimit, 10) : NaN;
    const limit = Number.isFinite(parsedLimit)
      ? Math.min(Math.max(parsedLimit, 1), BIBLE_TRIVIA_SESSION_SIZE)
      : BIBLE_TRIVIA_SESSION_SIZE;
    const trivia = await getBibleTrivia(context, ageBand, limit);
    return jsonOk(trivia);
  } catch (error) {
    return jsonError(error, path);
  }
}
