import {
  deleteAdminQuestion,
  updateQuestionStatus,
  type AdminQuestionKind,
} from "@/lib/server/admin-question-service";
import { requirePermission } from "@/lib/server/auth/service";
import { ensureDb } from "@/lib/server/db";
import { badRequest } from "@/lib/server/errors";
import { jsonError, jsonOk } from "@/lib/server/http";
import { isQuestionModerationStatus } from "@/lib/server/moderation";

export const runtime = "nodejs";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const path = "/api/admin/questions/:id";
  try {
    await ensureDb();
    await requirePermission(request, "approve_questions");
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

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const path = "/api/admin/questions/:id";
  try {
    await ensureDb();
    await requirePermission(request, "delete_questions");
    const { id } = await context.params;
    const kindParam = new URL(request.url).searchParams.get("kind");
    const kind =
      kindParam === "trivia" || kindParam === "verse" ? kindParam : undefined;
    await deleteAdminQuestion({ id, kind });
    return jsonOk({ deleted: true });
  } catch (error) {
    return jsonError(error, path);
  }
}
