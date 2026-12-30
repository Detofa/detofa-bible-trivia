import {
  isUserPermission,
  type UserPermission,
  type UserRole,
} from "./auth-types";

export type AuthUser = {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  permissions: UserPermission[];
};

export type ManagedUser = {
  id: string;
  email: string;
  name: string;
  role: "subadmin" | "user";
  permissions: UserPermission[];
};

export type DailyVisits = {
  timezone: "UTC+02:00";
  total: number;
  visits: { date: string; count: number }[];
};

async function parseJson(response: Response) {
  const data = (await response.json()) as Record<string, unknown>;
  if (!response.ok) {
    throw new Error(String(data.message ?? `Request failed (${response.status})`));
  }
  return data;
}

function mapAuthUser(value: unknown): AuthUser | null {
  if (!value || typeof value !== "object") return null;
  const map = value as Record<string, unknown>;
  return {
    id: String(map.id),
    email: String(map.email),
    name: String(map.name),
    role:
      map.role === "admin" || map.role === "subadmin" ? map.role : "user",
    permissions: Array.isArray(map.permissions)
      ? map.permissions.filter(isUserPermission)
      : [],
  };
}

function mapManagedUser(value: unknown): ManagedUser {
  const map = value as Record<string, unknown>;
  return {
    id: String(map.id),
    email: String(map.email),
    name: String(map.name),
    role: map.role === "subadmin" ? "subadmin" : "user",
    permissions: Array.isArray(map.permissions)
      ? map.permissions.filter(isUserPermission)
      : [],
  };
}

export async function fetchMe(): Promise<AuthUser | null> {
  const response = await fetch("/api/auth/me", { cache: "no-store" });
  const data = await parseJson(response);
  return mapAuthUser(data.user);
}

export async function registerAccount(input: {
  email: string;
  password: string;
  name?: string;
}): Promise<AuthUser> {
  const response = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const data = await parseJson(response);
  const user = mapAuthUser(data.user);
  if (!user) throw new Error("Registration response did not include a user.");
  return user;
}

export async function loginAccount(input: {
  email: string;
  password: string;
}): Promise<AuthUser> {
  const response = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const data = await parseJson(response);
  const user = mapAuthUser(data.user);
  if (!user) throw new Error("Login response did not include a user.");
  return user;
}

export async function logoutAccount(): Promise<void> {
  await fetch("/api/auth/logout", { method: "POST" });
}

export async function fetchRegistrationMeta(): Promise<{
  firstUserIsAdmin: boolean;
}> {
  const response = await fetch("/api/auth/register", { cache: "no-store" });
  const data = await parseJson(response);
  return { firstUserIsAdmin: data.firstUserIsAdmin === true };
}

export type AdminQuestion = {
  id: string;
  kind: "trivia" | "verse";
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  language: string;
  status: "active" | "censored" | "eliminated";
  weekStartDate?: string;
  weekEndDate?: string;
  verseId?: string;
  verseReference?: string;
  verseDate?: string;
  createdAt?: string;
};

function mapAdminQuestion(value: unknown): AdminQuestion {
  const row = value as Record<string, unknown>;
  return {
    id: String(row.id),
    kind: row.kind === "trivia" ? "trivia" : "verse",
    question: String(row.question ?? ""),
    options: Array.isArray(row.options)
      ? row.options.map((option) => String(option))
      : [],
    correctAnswer: String(row.correctAnswer ?? ""),
    explanation: String(row.explanation ?? ""),
    language: String(row.language ?? ""),
    status:
      row.status === "censored" || row.status === "eliminated"
        ? row.status
        : "active",
    weekStartDate: row.weekStartDate ? String(row.weekStartDate) : undefined,
    weekEndDate: row.weekEndDate ? String(row.weekEndDate) : undefined,
    verseId: row.verseId ? String(row.verseId) : undefined,
    verseReference: row.verseReference
      ? String(row.verseReference)
      : undefined,
    verseDate: row.verseDate ? String(row.verseDate) : undefined,
    createdAt: row.createdAt ? String(row.createdAt) : undefined,
  };
}

export async function fetchAdminQuestions(query: {
  kind?: string;
  status?: string;
  language?: string;
  search?: string;
  from?: string;
  to?: string;
}): Promise<AdminQuestion[]> {
  const params = new URLSearchParams();
  if (query.kind) params.set("kind", query.kind);
  if (query.status) params.set("status", query.status);
  if (query.language) params.set("language", query.language);
  if (query.search) params.set("search", query.search);
  if (query.from) params.set("from", query.from);
  if (query.to) params.set("to", query.to);
  const response = await fetch(`/api/admin/questions?${params.toString()}`, {
    cache: "no-store",
  });
  const data = await parseJson(response);
  return Array.isArray(data.questions)
    ? data.questions.map(mapAdminQuestion)
    : [];
}

export async function updateAdminQuestionStatus(input: {
  id: string;
  kind: "trivia" | "verse";
  status: "active" | "censored" | "eliminated";
}): Promise<AdminQuestion> {
  const response = await fetch(`/api/admin/questions/${input.id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: input.status, kind: input.kind }),
  });
  const data = await parseJson(response);
  return mapAdminQuestion(data.question);
}

export async function deleteAdminQuestion(input: {
  id: string;
  kind: "trivia" | "verse";
}): Promise<void> {
  const response = await fetch(
    `/api/admin/questions/${input.id}?kind=${input.kind}`,
    { method: "DELETE" },
  );
  await parseJson(response);
}

export async function fetchManagedUsers(): Promise<ManagedUser[]> {
  const response = await fetch("/api/admin/users", { cache: "no-store" });
  const data = await parseJson(response);
  return Array.isArray(data.users) ? data.users.map(mapManagedUser) : [];
}

export async function updateManagedUser(input: {
  id: string;
  role: "subadmin" | "user";
  permissions: UserPermission[];
}): Promise<ManagedUser> {
  const response = await fetch(`/api/admin/users/${input.id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      role: input.role,
      permissions: input.permissions,
    }),
  });
  const data = await parseJson(response);
  return mapManagedUser(data.user);
}

export async function fetchDailyVisits(): Promise<DailyVisits> {
  const response = await fetch("/api/admin/analytics/visits", {
    cache: "no-store",
  });
  const data = await parseJson(response);
  const visits = Array.isArray(data.visits)
    ? data.visits.map((item) => {
        const row = item as Record<string, unknown>;
        return { date: String(row.date), count: Number(row.count) };
      })
    : [];
  return {
    timezone: "UTC+02:00",
    total: Number(data.total ?? 0),
    visits,
  };
}

export async function requestPasswordReset(email: string): Promise<string> {
  const response = await fetch("/api/auth/forgot-password", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
  const data = await parseJson(response);
  return String(data.message ?? "");
}

export async function submitPasswordReset(input: {
  token: string;
  password: string;
}): Promise<void> {
  const response = await fetch("/api/auth/reset-password", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  await parseJson(response);
}
