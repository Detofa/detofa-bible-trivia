import {
  applySessionCookie,
  hasAnyUsers,
  registerUser,
} from "@/lib/server/auth/service";
import { ensureDb } from "@/lib/server/db";
import { jsonError, jsonOk } from "@/lib/server/http";

export const runtime = "nodejs";

export async function GET() {
  const path = "/api/auth/register";
  try {
    await ensureDb();
    const occupied = await hasAnyUsers();
    return jsonOk({
      registrationOpen: true,
      firstUserIsAdmin: !occupied,
    });
  } catch (error) {
    return jsonError(error, path);
  }
}

export async function POST(request: Request) {
  const path = "/api/auth/register";
  try {
    await ensureDb();
    const body = (await request.json()) as {
      email?: string;
      password?: string;
      name?: string;
    };
    const result = await registerUser({
      email: body.email ?? "",
      password: body.password ?? "",
      name: body.name,
    });
    const response = jsonOk({
      user: result.user,
      message:
        result.user.role === "admin"
          ? "Account created. You are the first user and have admin access."
          : "Account created.",
    });
    return applySessionCookie(response, result.token);
  } catch (error) {
    return jsonError(error, path);
  }
}
