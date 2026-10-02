import { resolveClientContext } from "@/lib/server/context";
import { ensureDb } from "@/lib/server/db";
import { jsonError, jsonOk } from "@/lib/server/http";
import { submitScore } from "@/lib/server/trivia-service";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const path = "/api/trivia/scores";
  try {
    await ensureDb();
    const url = new URL(request.url);
    const context = resolveClientContext(url.searchParams, request.headers);
    const body = (await request.json()) as {
      correct: number;
      total: number;
      percentage?: number;
      languageCode?: string;
      language?: string;
      weekId?: string;
      weekStartDate?: string;
      userId?: string;
    };
    const result = await submitScore(body, context);
    return jsonOk(result);
  } catch (error) {
    return jsonError(error, path);
  }
}
