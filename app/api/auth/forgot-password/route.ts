import { requestPasswordReset } from "@/lib/server/auth/password-reset";
import { ensureDb } from "@/lib/server/db";
import { jsonError, jsonOk } from "@/lib/server/http";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const path = "/api/auth/forgot-password";
  try {
    await ensureDb();
    const body = (await request.json()) as { email?: string };
    await requestPasswordReset(body.email ?? "");
    return jsonOk({
      message: "If the email is registered, a reset link has been sent.",
    });
  } catch (error) {
    return jsonError(error, path);
  }
}
