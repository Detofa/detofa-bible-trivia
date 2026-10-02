import { clearSessionCookie } from "@/lib/server/auth/service";
import { jsonOk } from "@/lib/server/http";

export const runtime = "nodejs";

export async function POST() {
  const response = jsonOk({ ok: true });
  return clearSessionCookie(response);
}
