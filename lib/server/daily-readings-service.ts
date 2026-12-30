import {
  buildVerseSegments,
  parseReferenceRange,
  type VerseSegment,
} from "../verse-segments";
import type { DailyReading, DailyReadings } from "../types";
import { fetchVerse } from "./bible-source";
import { localizeReference } from "./bible-books";
import { ApiError } from "./errors";
import { Language } from "./language";

const AELF_BASE_URL = "https://api.aelf.org/v1/messes";

const AELF_BOOKS: Record<string, string> = {
  Gn: "Genesis",
  Ex: "Exodus",
  Lv: "Leviticus",
  Nb: "Numbers",
  Dt: "Deuteronomy",
  Jos: "Joshua",
  Jg: "Judges",
  Rt: "Ruth",
  "1 S": "1 Samuel",
  "2 S": "2 Samuel",
  "1 R": "1 Kings",
  "2 R": "2 Kings",
  "1 Ch": "1 Chronicles",
  "2 Ch": "2 Chronicles",
  Esd: "Ezra",
  Ne: "Nehemiah",
  Tb: "Tobit",
  Jdt: "Judith",
  Est: "Esther",
  Jb: "Job",
  Ps: "Psalms",
  Pr: "Proverbs",
  Qo: "Ecclesiastes",
  Ct: "Song of Songs",
  Sg: "Wisdom",
  Si: "Sirach",
  Is: "Isaiah",
  Jr: "Jeremiah",
  Lm: "Lamentations",
  Ba: "Baruch",
  Ez: "Ezekiel",
  Dn: "Daniel",
  Os: "Hosea",
  Jl: "Joel",
  Am: "Amos",
  Ab: "Obadiah",
  Jon: "Jonah",
  Mi: "Micah",
  Na: "Nahum",
  Ha: "Habakkuk",
  So: "Zephaniah",
  Ag: "Haggai",
  Za: "Zechariah",
  Ml: "Malachi",
  "1 M": "1 Maccabees",
  "2 M": "2 Maccabees",
  Mt: "Matthew",
  Mc: "Mark",
  Lc: "Luke",
  Jn: "John",
  Ac: "Acts",
  Rm: "Romans",
  "1 Co": "1 Corinthians",
  "2 Co": "2 Corinthians",
  Ga: "Galatians",
  Ep: "Ephesians",
  Ph: "Philippians",
  Col: "Colossians",
  "1 Th": "1 Thessalonians",
  "2 Th": "2 Thessalonians",
  "1 Tm": "1 Timothy",
  "2 Tm": "2 Timothy",
  Tt: "Titus",
  Phm: "Philemon",
  He: "Hebrews",
  Jc: "James",
  "1 P": "1 Peter",
  "2 P": "2 Peter",
  "1 Jn": "1 John",
  "2 Jn": "2 John",
  "3 Jn": "3 John",
  Jude: "Jude",
  Ap: "Revelation",
};

const SINGLE_CHAPTER_BOOKS = new Set([
  "Obadiah",
  "Philemon",
  "2 John",
  "3 John",
  "Jude",
]);

const AELF_BOOK_ALIASES = Object.entries(AELF_BOOKS).sort(
  ([a], [b]) => b.length - a.length,
);

interface AelfReading {
  type: "lecture_1" | "lecture_2";
  reference: string;
}

export async function getDailyReadings(
  date: string,
  language: Language,
  versionCode: string,
  gospel: { reference: string; text: string; verses: VerseSegment[] },
): Promise<DailyReadings> {
  const lectionaryReadings = await fetchAelfReadings(date);
  const first = lectionaryReadings.find(
    (reading) => reading.type === "lecture_1",
  );
  if (!first) {
    throw new ApiError(
      502,
      `The Catholic lectionary did not provide a First Reading for ${date}.`,
      "BadGateway",
    );
  }
  const second = lectionaryReadings.find(
    (reading) => reading.type === "lecture_2",
  );

  const [firstReading, secondReading] = await Promise.all([
    fetchDailyReading(first.reference, "first", language, versionCode),
    second
      ? fetchDailyReading(second.reference, "second", language, versionCode)
      : Promise.resolve(null),
  ]);

  return {
    first: firstReading,
    second: secondReading,
    gospel: {
      type: "gospel",
      reference: gospel.reference,
      text: gospel.text,
      verses: gospel.verses,
    },
  };
}

export function toCanonicalAelfReference(reference: string): string {
  const normalized = reference
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  for (const [abbreviation, canonicalBook] of AELF_BOOK_ALIASES) {
    if (
      normalized.slice(0, abbreviation.length).toLowerCase() !==
        abbreviation.toLowerCase() ||
      normalized[abbreviation.length] !== " "
    ) {
      continue;
    }

    const citation = normalized.slice(abbreviation.length).trim();
    const citationParts = citation.split(/\s*;\s*/);
    const normalizedParts: string[] = [];
    for (const [index, part] of citationParts.entries()) {
      const chapterAndVerses = /^(\d+)\s*,\s*(.+)$/.exec(part);
      if (chapterAndVerses) {
        const verses = chapterAndVerses[2].replace(/\.\s*/g, ",");
        normalizedParts.push(`${chapterAndVerses[1]}:${verses}`);
        continue;
      }
      if (citationParts.length === 1 && /^\d+$/.test(part)) {
        return `${canonicalBook} ${part}`;
      }
      if (
        citationParts.length === 1 &&
        SINGLE_CHAPTER_BOOKS.has(canonicalBook)
      ) {
        return `${canonicalBook} ${part.replace(/\.\s*/g, ",")}`;
      }
      if (index > 0) {
        const laterChapter = /^(\d+)\s+(.+)$/.exec(part);
        if (laterChapter) {
          normalizedParts.push(
            `${laterChapter[1]}:${laterChapter[2].replace(/\.\s*/g, ",")}`,
          );
          continue;
        }
      }
      throw new ApiError(
        502,
        `Unsupported Catholic lectionary reference: ${reference}.`,
        "BadGateway",
      );
    }
    return `${canonicalBook} ${normalizedParts.join(",")}`;
  }

  throw new ApiError(
    502,
    `Unsupported Catholic lectionary book abbreviation: ${reference}.`,
    "BadGateway",
  );
}

async function fetchAelfReadings(date: string): Promise<AelfReading[]> {
  const url = `${AELF_BASE_URL}/${encodeURIComponent(date)}`;
  let response: Response;
  try {
    response = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(10000),
    });
  } catch (error) {
    throw new ApiError(
      502,
      `Unable to retrieve Catholic lectionary readings for ${date}: ${String(error)}`,
      "BadGateway",
    );
  }

  if (!response.ok) {
    throw new ApiError(
      502,
      `Catholic lectionary request for ${date} returned ${response.status}.`,
      "BadGateway",
    );
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch (error) {
    throw new ApiError(
      502,
      `Catholic lectionary returned invalid JSON for ${date}: ${String(error)}`,
      "BadGateway",
    );
  }

  const masses =
    isRecord(payload) && Array.isArray(payload.messes) ? payload.messes : [];
  const firstMass = masses.find(
    (mass) => isRecord(mass) && mass.nom === "Messe du jour",
  );
  const readings =
    isRecord(firstMass) && Array.isArray(firstMass.lectures)
      ? firstMass.lectures
      : [];

  return readings.flatMap((reading): AelfReading[] => {
    if (!isRecord(reading) || typeof reading.ref !== "string") {
      return [];
    }
    if (reading.type !== "lecture_1" && reading.type !== "lecture_2") {
      return [];
    }
    return [{ type: reading.type, reference: reading.ref }];
  });
}

async function fetchDailyReading(
  sourceReference: string,
  type: "first" | "second",
  language: Language,
  versionCode: string,
): Promise<DailyReading> {
  const canonicalReference = toCanonicalAelfReference(sourceReference);
  const fetchReference = canonicalReference.replace(
    /(\d+)[a-d](?=[^a-z]|$)/gi,
    "$1",
  );
  const fetched = await fetchVerse(fetchReference, versionCode, language);
  if (!fetched) {
    throw new ApiError(
      502,
      `Unable to load the ${type} reading (${canonicalReference}) in ${language}/${versionCode}.`,
      "BadGateway",
    );
  }

  const verses = buildVerseSegments(
    canonicalReference,
    fetched.text,
    fetched.verses ?? null,
  );
  const range = parseReferenceRange(canonicalReference);
  const startReference = canonicalReference.match(/^(.+?:\s*\d+)/)?.[1];
  if (range && startReference && verses[0]?.number !== range.start) {
    const fetchedStart = await fetchVerse(startReference, versionCode, language);
    const firstVerse =
      fetchedStart?.verses?.find((verse) => verse.number === range.start) ??
      (fetchedStart && !fetchedStart.verses?.length
        ? { number: range.start, text: fetchedStart.text }
        : null);
    if (!firstVerse) {
      throw new ApiError(
        502,
        `Unable to load the starting verse (${startReference}) for the ${type} reading.`,
        "BadGateway",
      );
    }
    verses.splice(
      0,
      verses.length,
      firstVerse,
      ...verses.filter((verse) => verse.number !== range.start),
    );
  }
  return {
    type,
    reference: localizeReference(canonicalReference, language),
    text: verses.map((verse) => verse.text).join(" ") || fetched.text,
    verses,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
