import { ensureDb } from "@/lib/server/db";
import { jsonError, jsonOk } from "@/lib/server/http";

export const runtime = "nodejs";

export async function POST() {
  const path = "/api/analytics/visits";
  try {
    const sequelize = await ensureDb();
    const visitDate = new Date(Date.now() + 2 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 10);
    await sequelize.query(
      `INSERT INTO page_visits ("visitDate", "count") VALUES (:visitDate, 1)
       ON CONFLICT ("visitDate") DO UPDATE SET "count" = "count" + 1`,
      { replacements: { visitDate } },
    );
    return jsonOk({ recorded: true });
  } catch (error) {
    return jsonError(error, path);
  }
}
