import { ensureDb } from "@/lib/server/db";
import { getUserId, jsonError, jsonOk } from "@/lib/server/http";
import { bookmarkVerse } from "@/lib/server/verse-service";

export const runtime = "nodejs";

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const path = `/api/verses/${id}/bookmark`;
  try {
    await ensureDb();
    const result = await bookmarkVerse(id, getUserId(request));
    return jsonOk(result);
  } catch (error) {
    return jsonError(error, path);
  }
}
