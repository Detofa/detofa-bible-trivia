import {
  updateQuestionStatus,
  type AdminQuestionKind,
} from "@/lib/server/admin-question-service";
import { requireAdmin } from "@/lib/server/auth/service";
import { ensureDb } from "@/lib/server/db";
import { badRequest } from "@/lib/server/errors";
import { jsonError, jsonOk } from "@/lib/server/http";
import {
  isQuestionModerationStatus,
} from "@/lib/server/moderation";

export const runtime = "nodejs";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const path = "/api/admin/questions/:id";
  try {
    await ensureDb();
    await requireAdmin(request);
    const { id } = await context.params;
    const body = (await request.json()) as {
      status?: string;
      kind?: string;
    };

    if (!isQuestionModerationStatus(body.status)) {
      throw badRequest("status must be active, censored, or eliminated.");
    }

    const kind =
      body.kind === "trivia" || body.kind === "verse"
        ? (body.kind as AdminQuestionKind)
        : undefined;

    const question = await updateQuestionStatus({
      id,
      kind,
      status: body.status,
    });
    return jsonOk({ question });
  } catch (error) {
    return jsonError(error, path);
  }
}
