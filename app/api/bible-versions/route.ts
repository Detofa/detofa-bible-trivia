import { listBibleVersions } from "@/lib/server/bible-version-service";
import { normalizeLanguage } from "@/lib/server/context";
import { ensureDb } from "@/lib/server/db";
import { jsonError, jsonOk } from "@/lib/server/http";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const path = "/api/bible-versions";
  try {
    await ensureDb();
    const url = new URL(request.url);
    const langParam =
      url.searchParams.get("lang") ?? url.searchParams.get("language");
    const filter = langParam ? normalizeLanguage(langParam) ?? undefined : undefined;
    const versions = await listBibleVersions(filter ?? undefined);
    return jsonOk(versions);
  } catch (error) {
    return jsonError(error, path);
  }
}
