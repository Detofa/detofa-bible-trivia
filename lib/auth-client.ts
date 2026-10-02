export type AuthUser = {
  id: string;
  email: string;
  name: string;
  role: "admin" | "user";
};

async function parseJson(response: Response) {
  const data = (await response.json()) as Record<string, unknown>;
  if (!response.ok) {
    throw new Error(String(data.message ?? `Request failed (${response.status})`));
  }
  return data;
}

export async function fetchMe(): Promise<AuthUser | null> {
  const response = await fetch("/api/auth/me", { cache: "no-store" });
  const data = await parseJson(response);
  const user = data.user;
  if (!user || typeof user !== "object") return null;
  const map = user as Record<string, unknown>;
  return {
    id: String(map.id),
    email: String(map.email),
    name: String(map.name),
    role: map.role === "admin" ? "admin" : "user",
  };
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
  const user = data.user as Record<string, unknown>;
  return {
    id: String(user.id),
    email: String(user.email),
    name: String(user.name),
    role: user.role === "admin" ? "admin" : "user",
  };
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
  const user = data.user as Record<string, unknown>;
  return {
    id: String(user.id),
    email: String(user.email),
    name: String(user.name),
    role: user.role === "admin" ? "admin" : "user",
  };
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
  const list = Array.isArray(data.questions) ? data.questions : [];
  return list.map((item) => {
    const row = item as Record<string, unknown>;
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
  });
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
  const row = data.question as Record<string, unknown>;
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
  };
}
