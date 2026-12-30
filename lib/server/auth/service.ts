import { User, type UserRole } from "../database/models/user.model";
import {
  hasPermission,
  type UserPermission,
} from "@/lib/auth-types";
import { badRequest, forbidden, unauthorized } from "../errors";
import { hashPassword, verifyPassword } from "./password";
import {
  SESSION_COOKIE,
  createSessionToken,
  parseCookies,
  sessionCookieOptions,
  verifySessionToken,
  type SessionPayload,
} from "./session";

export type PublicUser = {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  permissions: UserPermission[];
};

export async function registerUser(input: {
  email: string;
  password: string;
  name?: string;
}): Promise<{ user: PublicUser; token: string }> {
  const email = normalizeEmail(input.email);
  const password = input.password ?? "";
  const name = (input.name ?? "").trim() || email.split("@")[0] || "User";

  if (!email || !email.includes("@")) {
    throw badRequest("A valid email is required.");
  }
  if (password.length < 8) {
    throw badRequest("Password must be at least 8 characters.");
  }

  const existing = await User.findOne({ where: { email } });
  if (existing) {
    throw badRequest("An account with this email already exists.");
  }

  const userCount = await User.count();
  const role: UserRole = userCount === 0 ? "admin" : "user";

  const user = await User.create({
    email,
    name,
    passwordHash: hashPassword(password),
    role,
    permissions: [],
  });

  const publicUser = toPublicUser(user);
  const token = createSessionToken({
    userId: publicUser.id,
    role: publicUser.role,
    email: publicUser.email,
    authVersion: user.sessionVersion,
  });
  return { user: publicUser, token };
}

export async function loginUser(input: {
  email: string;
  password: string;
}): Promise<{ user: PublicUser; token: string }> {
  const email = normalizeEmail(input.email);
  const password = input.password ?? "";
  if (!email || !password) {
    throw badRequest("Email and password are required.");
  }

  const user = await User.findOne({ where: { email } });
  if (!user || !verifyPassword(password, user.passwordHash)) {
    throw unauthorized("Invalid email or password.");
  }

  const publicUser = toPublicUser(user);
  const token = createSessionToken({
    userId: publicUser.id,
    role: publicUser.role,
    email: publicUser.email,
    authVersion: user.sessionVersion,
  });
  return { user: publicUser, token };
}

export async function getSessionUser(
  request: Request,
): Promise<PublicUser | null> {
  const cookies = parseCookies(request.headers.get("cookie"));
  const token = cookies[SESSION_COOKIE];
  if (!token) return null;
  const session = verifySessionToken(token);
  if (!session) return null;

  const user = await User.findByPk(session.userId);
  if (!user) return null;
  if ((session.authVersion ?? 0) !== user.sessionVersion) return null;
  return toPublicUser(user);
}

export async function requireUser(request: Request): Promise<PublicUser> {
  const user = await getSessionUser(request);
  if (!user) {
    throw unauthorized("Sign in required.");
  }
  return user;
}

export async function requireAdmin(request: Request): Promise<PublicUser> {
  const user = await requireUser(request);
  if (user.role !== "admin") {
    throw forbidden("Admin access required.");
  }
  return user;
}

export async function requirePermission(
  request: Request,
  permission: UserPermission,
): Promise<PublicUser> {
  const user = await requireUser(request);
  if (!hasPermission(user.role, user.permissions, permission)) {
    throw forbidden("You do not have permission to perform this action.");
  }
  return user;
}

export async function requireAnyPermission(
  request: Request,
  permissions: readonly UserPermission[],
): Promise<PublicUser> {
  const user = await requireUser(request);
  if (
    !permissions.some((permission) =>
      hasPermission(user.role, user.permissions, permission),
    )
  ) {
    throw forbidden("You do not have permission to perform this action.");
  }
  return user;
}

export function applySessionCookie(
  response: Response,
  token: string,
): Response {
  const options = sessionCookieOptions();
  const parts = [
    `${SESSION_COOKIE}=${encodeURIComponent(token)}`,
    `Path=${options.path}`,
    `Max-Age=${options.maxAge}`,
    `SameSite=${options.sameSite}`,
    "HttpOnly",
  ];
  if (options.secure) parts.push("Secure");
  response.headers.append("Set-Cookie", parts.join("; "));
  return response;
}

export function clearSessionCookie(response: Response): Response {
  const options = sessionCookieOptions(0);
  const parts = [
    `${SESSION_COOKIE}=`,
    `Path=${options.path}`,
    "Max-Age=0",
    `SameSite=${options.sameSite}`,
    "HttpOnly",
  ];
  if (options.secure) parts.push("Secure");
  response.headers.append("Set-Cookie", parts.join("; "));
  return response;
}

export async function hasAnyUsers(): Promise<boolean> {
  return (await User.count()) > 0;
}

function toPublicUser(user: User): PublicUser {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    permissions: user.role === "subadmin" ? user.permissions ?? [] : [],
  };
}

function normalizeEmail(email: string): string {
  return String(email ?? "")
    .trim()
    .toLowerCase();
}

export type { SessionPayload };
