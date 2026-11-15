import type {
  BibleVersion,
  Language,
  TriviaQuestion,
  TriviaSession,
  DailyReading,
  DailyReadings,
  Verse,
} from "./types";
import { buildVerseSegments } from "./verse-segments";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "/api";

function cleanText(value: unknown): string {
  return String(value ?? "")
    .replaceAll("¶", " ")
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, " ")
    .replace(/[ \t]+/g, " ")
    .trim();
}

function parseVerses(
  raw: unknown,
  text: string,
  reference: string,
): Array<{ number: number; text: string }> {
  const stored = Array.isArray(raw)
    ? raw
        .filter((item): item is Record<string, unknown> =>
          Boolean(item && typeof item === "object"),
        )
        .map((item) => ({
          number: Number(item.number ?? item.verse ?? 0),
          text: cleanText(item.text ?? item.content ?? ""),
        }))
        .filter((item) => item.number > 0 && item.text)
    : null;
  return buildVerseSegments(reference, text, stored);
}

function parseDailyReading(raw: unknown): DailyReading | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const map = raw as Record<string, unknown>;
  if (
    map.type !== "first" &&
    map.type !== "second" &&
    map.type !== "gospel"
  ) {
    return null;
  }

  const reference = cleanText(map.reference);
  const text = cleanText(map.text);
  if (!reference || !text) return null;

  return {
    type: map.type,
    reference,
    text,
    verses: parseVerses(map.verses, text, reference),
  };
}

function parseDailyReadings(raw: unknown): DailyReadings | undefined {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return undefined;
  const map = raw as Record<string, unknown>;
  const first = parseDailyReading(map.first);
  const second = map.second === null ? null : parseDailyReading(map.second);
  const gospel = parseDailyReading(map.gospel);
  if (!first || (map.second !== null && !second) || !gospel) {
    return undefined;
  }
  return { first, second, gospel };
}

function asMap(data: unknown): Record<string, unknown> {
  if (data && typeof data === "object" && !Array.isArray(data)) {
    const map = data as Record<string, unknown>;
    if (map.data && typeof map.data === "object" && !Array.isArray(map.data)) {
      return map.data as Record<string, unknown>;
    }
    return map;
  }
  throw new Error("Unexpected API payload");
}

function asList(data: unknown): unknown[] {
  if (Array.isArray(data)) return data;
  if (data && typeof data === "object") {
    const map = data as Record<string, unknown>;
    const nested =
      map.data ?? map.items ?? map.questions ?? map.versions ?? map.dates;
    if (Array.isArray(nested)) return nested;
  }
  return [];
}

function parseQuestion(raw: Record<string, unknown>): TriviaQuestion | null {
  const rawOptions = raw.options ?? raw.choices ?? [];
  const options = Array.isArray(rawOptions)
    ? rawOptions.map((item) => cleanText(item))
    : [];
  if (options.length < 2) return null;

  let correctIndex = 0;
  if (raw.correctIndex != null) {
    correctIndex = Number(raw.correctIndex) || 0;
  } else if (raw.correctAnswer != null) {
    const answer = cleanText(raw.correctAnswer);
    const found = options.findIndex((option) => option === answer);
    correctIndex = found >= 0 ? found : 0;
  }

  const prompt = cleanText(raw.prompt ?? raw.question ?? raw.text ?? "");
  if (!prompt) return null;

  return {
    id: String(raw.id ?? raw._id ?? crypto.randomUUID()),
    prompt,
    options,
    correctIndex: Math.max(0, Math.min(correctIndex, options.length - 1)),
    correctAnswer: raw.correctAnswer ? cleanText(raw.correctAnswer) : undefined,
    explanation:
      raw.explanation != null || raw.reason != null
        ? cleanText(raw.explanation ?? raw.reason)
        : undefined,
  };
}

function parseQuestions(raw: unknown): TriviaQuestion[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item): item is Record<string, unknown> =>
      Boolean(item && typeof item === "object"),
    )
    .map(parseQuestion)
    .filter((item): item is TriviaQuestion => item !== null);
}

function parseSession(data: unknown): TriviaSession {
  if (Array.isArray(data)) {
    const questions = parseQuestions(data);
    return { questions, totalQuestions: questions.length, checkpointEvery: 5 };
  }
  const map = asMap(data);
  const questions = parseQuestions(map.questions ?? map.items ?? []);
  const every = Number(map.checkpointEvery ?? 5);
  return {
    questions,
    weekStartDate: map.weekStartDate ? String(map.weekStartDate) : String(map.date ?? ""),
    weekEndDate: map.weekEndDate ? String(map.weekEndDate) : undefined,
    language: map.language ? String(map.language) : undefined,
    totalQuestions: Number(map.totalQuestions ?? questions.length),
    checkpointEvery: every < 1 ? 5 : every,
  };
}

async function request<T>(
  path: string,
  options: {
    language: Language;
    version?: string;
    method?: string;
    query?: Record<string, string>;
    body?: unknown;
    timeoutMs?: number;
  },
): Promise<T> {
  const params = new URLSearchParams({
    lang: options.language,
    language: options.language,
    ...(options.version ? { version: options.version } : {}),
    ...options.query,
  });
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), options.timeoutMs ?? 30000);
  try {
    const response = await fetch(`${API_BASE}/${path}?${params.toString()}`, {
      method: options.method ?? "GET",
      headers: {
        "Content-Type": "application/json",
        "Accept-Language": options.language,
        ...(options.version ? { "X-Bible-Version": options.version } : {}),
        "X-User-Id": "anonymous",
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
      signal: controller.signal,
      cache: "no-store",
    });
    if (!response.ok) {
      throw new Error(`Request failed (${response.status})`);
    }
    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new Error("network");
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchVerseOfTheDay(
  language: Language,
  version: string,
  date?: string,
): Promise<Verse> {
  const data = await request<unknown>("verses/daily", {
    language,
    version,
    query: date ? { date } : undefined,
  });
  const json = asMap(data);
  return {
    id: String(json.id ?? json._id ?? ""),
    text: cleanText(json.text ?? json.content ?? ""),
    reference: cleanText(json.reference ?? json.citation ?? ""),
    verses: parseVerses(json.verses, cleanText(json.text ?? json.content ?? ""), cleanText(json.reference ?? json.citation ?? "")),
    readings: parseDailyReadings(json.readings),
    versionId: json.versionId ? String(json.versionId) : undefined,
    versionCode: String(json.versionCode ?? json.bibleVersion ?? ""),
    versionName: json.versionName ? String(json.versionName) : undefined,
    language: json.language ? String(json.language) : undefined,
    bookmarked: json.bookmarked === true || json.isBookmarked === true,
    date: json.date ? String(json.date).slice(0, 10) : undefined,
    liturgicalTitle: json.liturgicalTitle
      ? String(json.liturgicalTitle)
      : undefined,
    source: json.source ? String(json.source) : undefined,
    questions: parseQuestions(json.questions),
  };
}

export async function fetchAvailableVerseDates(
  language: Language,
  version: string,
): Promise<string[]> {
  const data = await request<unknown>("verses/dates", { language, version });
  return asList(data)
    .map((item) => String(item).slice(0, 10))
    .filter((item) => /^\d{4}-\d{2}-\d{2}$/.test(item));
}

export async function fetchBibleVersions(
  language: Language,
): Promise<BibleVersion[]> {
  const data = await request<unknown>("bible-versions", {
    language,
    query: { lang: language },
  });
  return asList(data)
    .filter((item): item is Record<string, unknown> =>
      Boolean(item && typeof item === "object"),
    )
    .map((item) => ({
      code: String(item.code ?? item.id ?? ""),
      name: String(item.name ?? item.title ?? item.code ?? ""),
      languageCode: String(item.languageCode ?? item.language ?? "en"),
    }))
    .filter((item) => item.code);
}

export async function fetchDailyQuiz(
  language: Language,
  version: string,
  ageBand: "under10" | "over10",
): Promise<TriviaSession> {
  const data = await request<unknown>("verses/daily/quiz", {
    language,
    version,
    query: { ageBand },
    timeoutMs: 120000,
  });
  return parseSession(data);
}

export async function fetchWeeklyTrivia(
  language: Language,
  ageBand: "under10" | "over10",
): Promise<TriviaSession> {
  const data = await request<unknown>("trivia/weekly", {
    language,
    query: { ageBand },
    timeoutMs: 120000,
  });
  return parseSession(data);
}

export async function fetchBibleTrivia(
  language: Language,
  ageBand: "under10" | "over10",
): Promise<TriviaSession> {
  const data = await request<unknown>("trivia/bible", {
    language,
    query: { ageBand },
    timeoutMs: 60000,
  });
  return parseSession(data);
}

export async function bookmarkVerse(
  verseId: string,
  language: Language,
): Promise<void> {
  await request(`verses/${verseId}/bookmark`, {
    language,
    method: "POST",
  });
}

export interface RelatedVerseItem {
  reference: string;
  displayReference: string;
  text: string;
  verses: Array<{ number: number; text: string }>;
  kind: string;
  reason: string;
}

export interface RelatedVersesPayload {
  sourceReference: string;
  theme: string;
  related: RelatedVerseItem[];
}

export async function fetchRelatedVerses(
  language: Language,
  version: string,
  options: { reference?: string; date?: string } = {},
): Promise<RelatedVersesPayload> {
  const data = await request<unknown>("verses/related", {
    language,
    version,
    query: {
      ...(options.reference ? { reference: options.reference } : {}),
      ...(options.date ? { date: options.date } : {}),
    },
    timeoutMs: 60000,
  });
  const map = asMap(data);
  const relatedRaw = Array.isArray(map.related) ? map.related : [];
  return {
    sourceReference: cleanText(map.sourceReference ?? ""),
    theme: cleanText(map.theme ?? ""),
    related: relatedRaw
      .filter((item): item is Record<string, unknown> =>
        Boolean(item && typeof item === "object"),
      )
      .map((item) => {
        const reference = cleanText(item.reference ?? "");
        const text = cleanText(item.text ?? "");
        const displayReference = cleanText(
          item.displayReference ?? item.reference ?? "",
        );
        return {
          reference,
          displayReference,
          text,
          verses: parseVerses(item.verses, text, reference),
          kind: cleanText(item.kind ?? "theme"),
          reason: cleanText(item.reason ?? ""),
        };
      })
      .filter((item) => item.reference && item.text),
  };
}


export async function submitScore(payload: {
  correct: number;
  total: number;
  language: Language;
  weekId?: string;
}): Promise<void> {
  await request("trivia/scores", {
    language: payload.language,
    method: "POST",
    body: {
      correct: payload.correct,
      total: payload.total,
      percentage:
        payload.total === 0
          ? 0
          : Math.round((payload.correct / payload.total) * 100),
      languageCode: payload.language,
      weekId: payload.weekId,
    },
  });
}
