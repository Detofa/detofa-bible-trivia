import { resetPassword } from "@/lib/server/auth/password-reset";
import { ensureDb } from "@/lib/server/db";
import { jsonError, jsonOk } from "@/lib/server/http";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const path = "/api/auth/reset-password";
  try {
    await ensureDb();
    const body = (await request.json()) as {
      token?: string;
      password?: string;
    };
    await resetPassword(body.token ?? "", body.password ?? "");
    return jsonOk({ message: "Password updated. You can now sign in." });
  } catch (error) {
    return jsonError(error, path);
  }
}
