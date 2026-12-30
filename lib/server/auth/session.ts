import { createHmac, timingSafeEqual } from "crypto";
import { getServerConfig } from "../config";
import type { UserRole } from "@/lib/auth-types";

export const SESSION_COOKIE = "detofa_session";
const SESSION_DAYS = 7;

export type SessionPayload = {
  userId: string;
  role: UserRole;
  email: string;
  authVersion?: number;
  exp: number;
};

export function createSessionToken(payload: Omit<SessionPayload, "exp">): string {
  const exp = Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000;
  const body = Buffer.from(
    JSON.stringify({ ...payload, exp }),
    "utf8",
  ).toString("base64url");
  const signature = sign(body);
  return `${body}.${signature}`;
}

export function verifySessionToken(token: string): SessionPayload | null {
  const [body, signature] = token.split(".");
  if (!body || !signature) return null;
  const expected = sign(body);
  try {
    const left = Buffer.from(signature);
    const right = Buffer.from(expected);
    if (left.length !== right.length || !timingSafeEqual(left, right)) {
      return null;
    }
  } catch {
    return null;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(body, "base64url").toString("utf8"),
    ) as SessionPayload;
    if (!payload?.userId || !payload.exp || payload.exp < Date.now()) {
      return null;
    }
    if (
      payload.role !== "admin" &&
      payload.role !== "subadmin" &&
      payload.role !== "user"
    ) {
      return null;
    }
    if (
      payload.authVersion !== undefined &&
      (!Number.isInteger(payload.authVersion) || payload.authVersion < 0)
    ) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export function sessionCookieOptions(maxAgeSeconds = SESSION_DAYS * 86400) {
  const secure = getServerConfig().nodeEnv === "production";
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    maxAge: maxAgeSeconds,
    secure,
  };
}

export function parseCookies(header: string | null): Record<string, string> {
  if (!header) return {};
  const out: Record<string, string> = {};
  for (const part of header.split(";")) {
    const index = part.indexOf("=");
    if (index < 0) continue;
    const key = part.slice(0, index).trim();
    const value = part.slice(index + 1).trim();
    if (key) out[key] = decodeURIComponent(value);
  }
  return out;
}

function sign(body: string): string {
  const secret = getServerConfig().sessionSecret;
  return createHmac("sha256", secret).update(body).digest("base64url");
}
