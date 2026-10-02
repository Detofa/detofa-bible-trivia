import { localizeReference, toCanonicalReference } from "../bible-books";
import { fetchVerse } from "../bible-source";
import { getLiturgicalDay, localize } from "../calendar/liturgical-calendar";
import type { LocalizedText } from "../calendar/liturgical-types";
import { ClientContext } from "../context";
import {
  buildVerseSegments,
  type VerseSegment,
} from "../../verse-segments";
import {
  PASSAGE_RELATED,
  THEME_RELATED,
  type RelatedVerseRef,
  type RelationKind,
} from "./catalog";

export interface RelatedVerseItem {
  reference: string;
  displayReference: string;
  text: string;
  verses: VerseSegment[];
  kind: RelationKind;
  reason: string;
  source?: string;
}

export interface RelatedVersesResponse {
  sourceReference: string;
  theme: string;
  related: RelatedVerseItem[];
}

/**
 * Resolve Scripture passages that illuminate the same mystery as today's reading:
 * curated parallels / fulfillments, theme-tag matches, and nearby literary context.
 */
export async function getRelatedVerses(
  context: ClientContext,
  options: { reference?: string; date?: string } = {},
): Promise<RelatedVersesResponse> {
  const day = options.date ? getLiturgicalDay(options.date) : null;
  // Prefer the lectionary’s English canonical reference (API-friendly).
  // Client UIs may pass a localized display reference (e.g. “Jean 1:47-51”).
  const sourceReference =
    day?.gospelReference ||
    toCanonicalReference(options.reference?.trim() || "") ||
    "";
  if (!sourceReference) {
    return { sourceReference: "", theme: "", related: [] };
  }

  const themeText = day
    ? localize(day.readingTheme, context.language)
    : "";
  const themeEn = day ? day.readingTheme.en : "";

  const candidates = collectCandidates(sourceReference, themeEn, themeText);
  const related: RelatedVerseItem[] = [];
  const seen = new Set<string>([normalizeKey(sourceReference)]);

  for (const candidate of candidates) {
    const key = normalizeKey(candidate.reference);
    if (seen.has(key)) continue;
    seen.add(key);

    const fetched = await fetchVerse(
      candidate.reference,
      context.versionCode,
      context.language,
    );
    if (!fetched?.text) continue;

    const reference = fetched.reference || candidate.reference;
    const verses = buildVerseSegments(
      reference,
      fetched.text,
      fetched.verses,
    );

    related.push({
      reference: candidate.reference,
      displayReference: localizeReference(reference, context.language),
      text: fetched.text,
      verses,
      kind: candidate.kind,
      reason: localize(candidate.reason, context.language),
      source: fetched.source,
    });

    if (related.length >= 6) break;
  }

  return {
    sourceReference,
    theme: themeText,
    related,
  };
}

function collectCandidates(
  sourceReference: string,
  themeEn: string,
  themeLocalized: string,
): RelatedVerseRef[] {
  const out: RelatedVerseRef[] = [];
  const pushAll = (items: RelatedVerseRef[]) => {
    for (const item of items) out.push(item);
  };

  // 1) Exact / prefix match in curated passage map.
  pushAll(matchPassageCatalog(sourceReference));

  // 2) Theme tags from liturgical theme (+ a bit of the English theme string).
  pushAll(matchThemeCatalog(`${themeEn} ${themeLocalized} ${sourceReference}`));

  // 3) Literary neighbors in the same chapter (always useful for context).
  const neighbors = literaryNeighbors(sourceReference);
  pushAll(neighbors);

  return out;
}

function matchPassageCatalog(reference: string): RelatedVerseRef[] {
  const exact = PASSAGE_RELATED[reference];
  if (exact) return exact;

  const normalized = normalizeKey(reference);
  for (const [key, items] of Object.entries(PASSAGE_RELATED)) {
    if (normalizeKey(key) === normalized) return items;
    // e.g. catalog "John 1:47-51" matches request "John 1:47"
    if (
      overlapsReference(key, reference) ||
      overlapsReference(reference, key)
    ) {
      return items;
    }
  }
  return [];
}

function matchThemeCatalog(haystack: string): RelatedVerseRef[] {
  const lower = haystack.toLowerCase();
  const matched: RelatedVerseRef[] = [];
  for (const entry of THEME_RELATED) {
    if (entry.tags.some((tag) => lower.includes(tag.toLowerCase()))) {
      matched.push(...entry.verses);
    }
  }
  return matched;
}

function literaryNeighbors(reference: string): RelatedVerseRef[] {
  const parsed = parseReference(reference);
  if (!parsed) return [];

  const { book, chapter, start, end } = parsed;
  const items: RelatedVerseRef[] = [];

  if (start > 1) {
    const from = Math.max(1, start - 3);
    const to = start - 1;
    items.push({
      reference:
        from === to
          ? `${book} ${chapter}:${from}`
          : `${book} ${chapter}:${from}-${to}`,
      kind: "context",
      reason: neighborReason("before"),
    });
  }

  // A short continuation after the reading, when the chapter continues.
  if (end < start + 40) {
    const from = end + 1;
    const to = end + 2;
    items.push({
      reference: `${book} ${chapter}:${from}-${to}`,
      kind: "context",
      reason: neighborReason("after"),
    });
  }

  return items;
}

function neighborReason(side: "before" | "after"): LocalizedText {
  if (side === "before") {
    return {
      en: "Verses just before today’s reading — hear the story leading into it.",
      fr: "Versets juste avant la lecture du jour — le récit qui y conduit.",
      sw: "Aya zilizotangulia somo la leo — hadithi inayoingia ndani yake.",
    };
  }
  return {
    en: "Verses that follow today’s reading — see how the scene continues.",
    fr: "Versets qui suivent la lecture du jour — la suite de la scène.",
    sw: "Aya zinazofuata somo la leo — jinsi tukio linavyoendelea.",
  };
}

function parseReference(reference: string): {
  book: string;
  chapter: number;
  start: number;
  end: number;
} | null {
  const match = reference
    .trim()
    .match(
      /^((?:\d\s+)?[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ\s]+?)\s+(\d+):(\d+)(?:\s*-\s*(?:\d+:)?(\d+))?/,
    );
  if (!match) return null;
  const book = match[1].replace(/\s+/g, " ").trim();
  const chapter = Number(match[2]);
  const start = Number(match[3]);
  const end = match[4] ? Number(match[4]) : start;
  if (![chapter, start, end].every(Number.isFinite)) return null;
  return { book, chapter, start, end: Math.max(start, end) };
}

/** Loose overlap: same book+chapter and intersecting verse ranges. */
function overlapsReference(a: string, b: string): boolean {
  const left = parseReference(a);
  const right = parseReference(b);
  if (!left || !right) return false;
  if (
    left.book.toLowerCase() !== right.book.toLowerCase() ||
    left.chapter !== right.chapter
  ) {
    return false;
  }
  return left.start <= right.end && right.start <= left.end;
}

function normalizeKey(reference: string): string {
  return reference.toLowerCase().replace(/\s+/g, " ").trim();
}
