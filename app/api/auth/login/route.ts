import { applySessionCookie, loginUser } from "@/lib/server/auth/service";
import { ensureDb } from "@/lib/server/db";
import { jsonError, jsonOk } from "@/lib/server/http";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const path = "/api/auth/login";
  try {
    await ensureDb();
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };
    const result = await loginUser({
      email: body.email ?? "",
      password: body.password ?? "",
    });
    const response = jsonOk({ user: result.user });
    return applySessionCookie(response, result.token);
  } catch (error) {
    return jsonError(error, path);
  }
}
