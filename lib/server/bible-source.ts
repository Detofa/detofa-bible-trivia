import { Language } from "./language";
import type { VerseSegment } from "../verse-segments";

export type { VerseSegment };

export interface FetchedVerse {
  reference: string;
  text: string;
  translation: string;
  source: string;
  verses?: VerseSegment[];
}

const VERSION_SOURCES: Record<
  string,
  { supersearch?: string; bibleApi?: string }
> = {
  KJV: { supersearch: "kjv", bibleApi: "kjv" },
  NABRE: { bibleApi: "dra", supersearch: "kjv" },
  LouisSegond: { supersearch: "segond_1910" },
  Aelf: { supersearch: "segond_1910" },
  SwahiliUV: { supersearch: "swahili" },
};

export async function fetchVerse(
  reference: string,
  versionCode: string,
  language: Language,
): Promise<FetchedVerse | null> {
  const mapping = VERSION_SOURCES[versionCode] ?? VERSION_SOURCES.KJV;
  const attempts: Array<() => Promise<FetchedVerse | null>> = [];

  if (mapping.supersearch) {
    attempts.push(() =>
      fetchSuperSearch(reference, mapping.supersearch as string),
    );
  }
  if (mapping.bibleApi) {
    attempts.push(() => fetchBibleApi(reference, mapping.bibleApi as string));
  }
  if (language === Language.EN) {
    attempts.push(() => fetchBibleApi(reference, "kjv"));
  }

  for (const attempt of attempts) {
    try {
      const result = await attempt();
      if (result?.text) {
        return result;
      }
    } catch (error) {
      console.warn(
        `Open Bible fetch failed for ${reference} (${versionCode}): ${String(error)}`,
      );
    }
  }

  return null;
}

async function fetchBibleApi(
  reference: string,
  translation: string,
): Promise<FetchedVerse | null> {
  const url = `https://bible-api.com/${encodeURIComponent(reference)}?translation=${encodeURIComponent(translation)}`;
  const payload = await getJson<{
    reference?: string;
    text?: string;
    translation_id?: string;
    verses?: Array<{ verse?: number; text?: string }>;
  }>(url);

  const verses = (payload.verses ?? [])
    .map((item) => ({
      number: Number(item.verse),
      text: String(item.text ?? "")
        .replace(/\s+/g, " ")
        .trim(),
    }))
    .filter((item) => Number.isFinite(item.number) && item.text);

  const text =
    verses.length > 0
      ? verses.map((item) => item.text).join(" ")
      : payload.text?.replace(/\s+/g, " ").trim();

  if (!text) {
    return null;
  }

  return {
    reference: payload.reference || reference,
    text,
    translation: payload.translation_id || translation,
    source: "bible-api.com",
    verses: verses.length > 0 ? verses : undefined,
  };
}

async function fetchSuperSearch(
  reference: string,
  bible: string,
): Promise<FetchedVerse | null> {
  const url = `https://api.biblesupersearch.com/api?reference=${encodeURIComponent(reference)}&bible=${encodeURIComponent(bible)}`;
  const payload = await getJson<Record<string, unknown>>(url);
  const extracted = extractSuperSearchVerses(payload);
  if (!extracted.text) {
    return null;
  }
  return {
    reference,
    text: extracted.text,
    translation: bible,
    source: "api.biblesupersearch.com",
    verses: extracted.verses,
  };
}

function extractSuperSearchVerses(payload: Record<string, unknown>): {
  text: string;
  verses?: VerseSegment[];
} {
  const verses: VerseSegment[] = [];
  const chunks: string[] = [];

  const visit = (node: unknown): void => {
    if (!node) {
      return;
    }
    if (typeof node === "string") {
      return;
    }
    if (Array.isArray(node)) {
      node.forEach(visit);
      return;
    }
    if (typeof node === "object") {
      const record = node as Record<string, unknown>;
      const verseNo = Number(record.verse ?? record.verse_number);
      const rawText =
        typeof record.text === "string"
          ? record.text
          : typeof record.verse_text === "string"
            ? record.verse_text
            : "";
      const cleaned = rawText
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim();
      if (cleaned) {
        chunks.push(cleaned);
        if (Number.isFinite(verseNo) && verseNo > 0) {
          verses.push({ number: verseNo, text: cleaned });
        }
      }
      Object.values(record).forEach(visit);
    }
  };

  visit(payload.results);
  visit(payload.search);

  const uniqueVerses = dedupeVerses(verses);
  return {
    text: (uniqueVerses.length ? uniqueVerses.map((v) => v.text) : chunks)
      .join(" ")
      .trim(),
    verses: uniqueVerses.length > 1 ? uniqueVerses : undefined,
  };
}

function dedupeVerses(verses: VerseSegment[]): VerseSegment[] {
  const byNumber = new Map<number, string>();
  for (const verse of verses) {
    if (!byNumber.has(verse.number)) {
      byNumber.set(verse.number, verse.text);
    }
  }
  return [...byNumber.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([number, text]) => ({ number, text }));
}

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    headers: { Accept: "application/json", "User-Agent": "Detofa/1.0" },
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) {
    throw new Error(`${url} returned ${response.status}`);
  }
  return (await response.json()) as T;
}
