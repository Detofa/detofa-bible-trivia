import { resolveClientContext } from "@/lib/server/context";
import { ensureDb } from "@/lib/server/db";
import { jsonError, jsonOk } from "@/lib/server/http";
import { submitAnswers } from "@/lib/server/trivia-service";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const path = "/api/trivia/submit";
  try {
    await ensureDb();
    const url = new URL(request.url);
    const context = resolveClientContext(url.searchParams, request.headers);
    const body = (await request.json()) as {
      answers: Array<{ questionId: string; answer: string }>;
      weekStartDate?: string;
      language?: string;
      lang?: string;
      userId?: string;
    };
    const result = await submitAnswers(body, context);
    return jsonOk(result);
  } catch (error) {
    return jsonError(error, path);
  }
}
