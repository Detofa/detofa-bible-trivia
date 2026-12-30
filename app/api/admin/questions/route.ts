import {
  listAdminQuestions,
  type AdminQuestionKind,
} from "@/lib/server/admin-question-service";
import { requireAnyPermission } from "@/lib/server/auth/service";
import { ensureDb } from "@/lib/server/db";
import { jsonError, jsonOk } from "@/lib/server/http";
import { Language } from "@/lib/server/language";
import {
  isQuestionModerationStatus,
  type QuestionModerationStatus,
} from "@/lib/server/moderation";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const path = "/api/admin/questions";
  try {
    await ensureDb();
    await requireAnyPermission(request, [
      "approve_questions",
      "delete_questions",
    ]);
    const url = new URL(request.url);
    const kindParam = url.searchParams.get("kind") ?? "all";
    const statusParam = url.searchParams.get("status") ?? "all";
    const languageParam = url.searchParams.get("language") ?? "all";
    const search = url.searchParams.get("search") ?? undefined;
    const from = url.searchParams.get("from") ?? undefined;
    const to = url.searchParams.get("to") ?? undefined;
    const limit = Number(url.searchParams.get("limit") ?? "200");

    const kind =
      kindParam === "trivia" || kindParam === "verse" || kindParam === "all"
        ? (kindParam as "all" | AdminQuestionKind)
        : "all";
    const status =
      statusParam === "all" || isQuestionModerationStatus(statusParam)
        ? (statusParam as QuestionModerationStatus | "all")
        : "all";
    const language =
      languageParam === "all" ||
      languageParam === Language.EN ||
      languageParam === Language.FR ||
      languageParam === Language.SW
        ? (languageParam as Language | "all")
        : "all";

    const result = await listAdminQuestions({
      kind,
      status,
      language,
      search,
      from: from || undefined,
      to: to || undefined,
      limit: Number.isFinite(limit) ? limit : 200,
    });
    return jsonOk(result);
  } catch (error) {
    return jsonError(error, path);
  }
}
