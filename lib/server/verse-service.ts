import { Op, UniqueConstraintError } from "sequelize";
import {
  buildVerseSegments,
  type VerseSegment,
} from "../verse-segments";
import { AgeBand, isAgeBand, parseAgeBand } from "./age-band";
import { answersUseEnglishBookNames, localizeReference } from "./bible-books";
import { fetchVerse } from "./bible-source";
import { getLiturgicalDay } from "./calendar/liturgical-calendar";
import { getReadingReference } from "./calendar/scripture-readings";
import { ClientContext } from "./context";
import {
  addDays,
  getIsoWeekEnd,
  getIsoWeekStart,
  toDateOnly,
} from "./date";
import {
  BibleVersion,
  Verse,
  VerseBookmark,
  VerseQuestion,
} from "./database/models";
import { ApiError, notFound } from "./errors";
import { DEFAULT_VERSION_BY_LANGUAGE, Language } from "./language";
import { QUIZ_CHECKPOINT_EVERY, QUIZ_MIN_QUESTIONS } from "./quiz-constants";
import {
  generateQuestionsForVerse,
  hasAdultDifficultyMix,
  hasBalancedCompleteMix,
} from "./verse-question-generator";
import { getDailyReadings } from "./daily-readings-service";
import type { DailyReadings } from "../types";

const QUESTION_INSERT_CHUNK = 25;

export interface VerseQuestionResponse {
  id: string;
  prompt: string;
  question: string;
  options: string[];
  correctAnswer: string;
  correctIndex: number;
  explanation: string;
  ageBand?: AgeBand;
}

export interface VerseResponse {
  id: string;
  date: string;
  reference: string;
  text: string;
  verses: VerseSegment[];
  language: string;
  versionId: string;
  versionCode: string;
  versionName?: string;
  bookmarked: boolean;
  liturgicalTitle?: string;
  source?: string | null;
  questions: VerseQuestionResponse[];
}

export type DailyVerseResponse = VerseResponse & { readings: DailyReadings };

export async function getDailyVerse(
  context: ClientContext,
  dateParam?: string,
  userId = "anonymous",
  ageBand: AgeBand = "over10",
): Promise<VerseResponse> {
  const date = dateParam || toDateOnly();
  const verse = await resolveVerse(date, context);
  const questions = await ensureQuestions(verse, ageBand);
  const bookmarked = await isBookmarked(verse.id, userId);
  return toResponse(verse, bookmarked, questions);
}

export async function getDailyVerseWithReadings(
  context: ClientContext,
  dateParam?: string,
  userId = "anonymous",
): Promise<DailyVerseResponse> {
  const verse = await getDailyVerse(context, dateParam, userId);
  const readings = await getDailyReadings(
    verse.date,
    context.language,
    verse.versionCode,
    verse,
  );
  return { ...verse, readings };
}

/** Distinct calendar days that already have a cached verse for this language/version. */
export async function listAvailableVerseDates(
  context: ClientContext,
): Promise<string[]> {
  const version = await BibleVersion.findOne({
    where: { code: context.versionCode },
  });
  const where: {
    language: Language;
    versionId?: string;
  } = { language: context.language };
  if (version) {
    where.versionId = version.id;
  }

  const rows = await Verse.findAll({
    attributes: ["date"],
    where,
    order: [["date", "DESC"]],
  });

  const seen = new Set<string>();
  const dates: string[] = [];
  for (const row of rows) {
    const date = normalizeVerseDate(row.date);
    if (!date || seen.has(date)) continue;
    seen.add(date);
    dates.push(date);
  }
  return dates;
}

function normalizeVerseDate(value: unknown): string | undefined {
  if (!value) return undefined;
  if (typeof value === "string") return value.slice(0, 10);
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return toDateOnly(value);
  }
  return String(value).slice(0, 10);
}

export async function getDailyQuiz(
  context: ClientContext,
  dateParam?: string,
  ageBand: AgeBand = "over10",
): Promise<{
  date: string;
  reference: string;
  verseId: string;
  ageBand: AgeBand;
  questions: VerseQuestionResponse[];
  totalQuestions: number;
  checkpointEvery: number;
}> {
  const verseResponse = await getDailyVerse(
    context,
    dateParam,
    "anonymous",
    ageBand,
  );
  if (!verseResponse.questions.length) {
    throw notFound(
      "No knowledge questions could be generated for this verse.",
    );
  }
  return {
    date: verseResponse.date,
    reference: verseResponse.reference,
    verseId: verseResponse.id,
    ageBand,
    questions: verseResponse.questions,
    totalQuestions: verseResponse.questions.length,
    checkpointEvery: QUIZ_CHECKPOINT_EVERY,
  };
}

export async function getWeekQuestions(
  context: ClientContext,
  weekStartDate?: string,
  ageBand: AgeBand = "over10",
): Promise<VerseQuestionResponse[]> {
  const weekStart = weekStartDate || getIsoWeekStart();
  const weekEnd = getIsoWeekEnd(weekStart);
  const perDay: VerseQuestionResponse[][] = [];

  for (let date = weekStart; date <= weekEnd; date = addDays(date, 1)) {
    try {
      const daily = await getDailyVerse(context, date, "anonymous", ageBand);
      if (daily.questions.length) {
        perDay.push(daily.questions);
      }
    } catch (error) {
      console.warn(`Could not build a quiz item for ${date}: ${String(error)}`);
    }
  }

  return pickRoundRobin(perDay, QUIZ_MIN_QUESTIONS);
}

export async function bookmarkVerse(
  verseId: string,
  userId = "anonymous",
): Promise<{ bookmarked: boolean; verseId: string }> {
  const verse = await Verse.findByPk(verseId);
  if (!verse) {
    throw notFound(`Verse ${verseId} was not found.`);
  }

  try {
    await VerseBookmark.findOrCreate({
      where: { verseId, userId },
      defaults: { verseId, userId },
    });
  } catch (error) {
    console.warn(`Bookmark persist failed for ${verseId}: ${String(error)}`);
    throw new ApiError(500, "Unable to save bookmark", "InternalServerError");
  }

  return { bookmarked: true, verseId };
}

async function resolveVerse(
  date: string,
  context: ClientContext,
): Promise<Verse> {
  const cached = await findWithFallback(date, context);
  if (cached) {
    return cached;
  }

  const version = await resolveVersion(context);
  const reference = getReadingReference(date);
  const fetched = await fetchVerse(
    reference,
    version.code,
    context.language,
  );

  if (!fetched) {
    throw notFound(
      `No open-source verse could be loaded for ${date} (${reference}, ${context.language}/${version.code}).`,
    );
  }

  // Prefer create + re-fetch over findOrCreate: Sequelize can return a
  // client-side UUID that never landed in Postgres under concurrency.
  const where = {
    date,
    versionId: version.id,
    language: context.language,
  };
  let verse = await Verse.findOne({ where });
  if (!verse) {
    try {
      verse = await Verse.create({
        ...where,
        reference: fetched.reference,
        text: fetched.text,
      });
    } catch (error) {
      if (!(error instanceof UniqueConstraintError)) {
        throw error;
      }
      verse = await Verse.findOne({ where });
      if (!verse) {
        throw error;
      }
    }
  }

  const persisted = await Verse.findByPk(verse.id);
  if (!persisted) {
    throw new ApiError(
      500,
      `Verse row was not persisted for ${date}.`,
      "InternalServerError",
    );
  }
  verse = persisted;

  // Prefer API verse breakdown when available by encoding numbers into text
  // for later parsing (no schema migration required).
  if (
    fetched.verses?.length &&
    !/\b\d{1,3}¶/.test(verse.text) &&
    fetched.verses.length > 1
  ) {
    verse.text = fetched.verses
      .map((item) => `${item.number}¶${item.text}`)
      .join("\n");
    verse.reference = fetched.reference;
    await verse.save();
  }

  verse.version = version;
  (verse as Verse & { source?: string }).source = fetched.source;
  (verse as Verse & { fetchedVerses?: VerseSegment[] }).fetchedVerses =
    fetched.verses;
  return verse;
}

async function resolveVersion(context: ClientContext): Promise<BibleVersion> {
  const requested = await BibleVersion.findOne({
    where: { code: context.versionCode },
  });
  if (requested) {
    return requested;
  }
  const fallbackCode = DEFAULT_VERSION_BY_LANGUAGE[context.language];
  const fallback = await BibleVersion.findOne({
    where: { code: fallbackCode },
  });
  if (!fallback) {
    throw notFound(
      `Bible version ${context.versionCode} is not configured.`,
    );
  }
  return fallback;
}

async function ensureQuestions(
  verse: Verse,
  ageBand: AgeBand = "over10",
): Promise<VerseQuestion[]> {
  const verseId = String(verse.getDataValue("id") ?? verse.id);
  const language = verse.language;

  const existing = await VerseQuestion.findAll({
    where: { verseId, language, ageBand },
    order: [["createdAt", "ASC"]],
  });
  const active = existing.filter(
    (row) => !row.status || row.status === "active",
  );

  const balanced =
    active.length >= QUIZ_MIN_QUESTIONS &&
    hasBalancedCompleteMix(
      active.slice(0, QUIZ_MIN_QUESTIONS).map((row) => row.question),
    ) &&
    !answersUseEnglishBookNames(
      active.slice(0, QUIZ_MIN_QUESTIONS).map((row) => row.correctAnswer),
      language as Language,
    ) &&
    (ageBand !== "over10" ||
      hasAdultDifficultyMix(
        active.slice(0, QUIZ_MIN_QUESTIONS).map((row) => row.question),
      ));
  if (balanced) {
    return active.slice(0, QUIZ_MIN_QUESTIONS);
  }

  // Regenerate only this age band's public questions; keep censored/eliminated.
  if (active.length) {
    await VerseQuestion.destroy({
      where: {
        id: active.map((row) => row.id),
      },
    });
  }

  const dateValue = verse.getDataValue("date") ?? verse.date;
  const date =
    typeof dateValue === "string"
      ? dateValue.slice(0, 10)
      : toDateOnly(dateValue instanceof Date ? dateValue : new Date(String(dateValue)));

  const generated = generateQuestionsForVerse({
    date,
    reference: verse.reference,
    text: verse.text
      .replace(/\d+¶/g, "")
      .replace(/\n+/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
    language: language as Language,
    ageBand,
  }).slice(0, QUIZ_MIN_QUESTIONS);

  const sequelize = Verse.sequelize;
  if (!sequelize) {
    throw new ApiError(500, "Database is not initialized.", "InternalServerError");
  }

  await sequelize.transaction(async (transaction) => {
    const locked = await Verse.findByPk(verseId, {
      transaction,
      lock: transaction.LOCK.UPDATE,
    });
    if (!locked) {
      throw new ApiError(
        500,
        `Cannot create questions: verse ${verseId} is missing.`,
        "InternalServerError",
      );
    }

    const rows = generated.map((row) => ({
      verseId,
      question: row.question,
      options: row.options,
      correctAnswer: row.correctAnswer,
      explanation: row.explanation,
      language: row.language,
      ageBand: row.ageBand,
      status: "active" as const,
    }));

    for (let i = 0; i < rows.length; i += QUESTION_INSERT_CHUNK) {
      await VerseQuestion.bulkCreate(rows.slice(i, i + QUESTION_INSERT_CHUNK), {
        transaction,
      });
    }
  });

  const refreshed = await VerseQuestion.findAll({
    where: {
      verseId,
      language,
      ageBand,
      status: "active",
    },
    order: [["createdAt", "ASC"]],
    limit: QUIZ_MIN_QUESTIONS,
  });
  return refreshed;
}

async function findWithFallback(
  date: string,
  context: ClientContext,
): Promise<Verse | null> {
  const include = [{ model: BibleVersion }];
  const requestedVersion = await BibleVersion.findOne({
    where: { code: context.versionCode },
  });

  if (requestedVersion) {
    const exact = await Verse.findOne({
      where: {
        date,
        versionId: requestedVersion.id,
        language: context.language,
      },
      include,
    });
    if (exact) {
      return exact;
    }
  }

  return null;
}

async function isBookmarked(verseId: string, userId: string): Promise<boolean> {
  const count = await VerseBookmark.count({
    where: { verseId, userId: { [Op.or]: [userId, "anonymous"] } },
  });
  return count > 0;
}

function toQuestionResponse(question: VerseQuestion): VerseQuestionResponse {
  const correctIndex = Math.max(
    0,
    question.options.findIndex(
      (option) =>
        option.trim().toLowerCase() ===
        question.correctAnswer.trim().toLowerCase(),
    ),
  );
  return {
    id: question.id,
    prompt: question.question,
    question: question.question,
    options: question.options,
    correctAnswer: question.correctAnswer,
    correctIndex,
    explanation: question.explanation,
    ageBand: (() => {
      if (
        !question.ageBand ||
        (!isAgeBand(question.ageBand) &&
          question.ageBand !== "under15" &&
          question.ageBand !== "over15")
      ) {
        return undefined;
      }
      return parseAgeBand(question.ageBand);
    })(),
  };
}

function toResponse(
  verse: Verse,
  bookmarked: boolean,
  questions: VerseQuestion[],
): VerseResponse {
  const liturgical = getLiturgicalDay(verse.date);
  const fetchedVerses = (verse as Verse & { fetchedVerses?: VerseSegment[] })
    .fetchedVerses;
  const verses = buildVerseSegments(
    verse.reference,
    // Quiz generation uses plain text; strip encoding markers for display parse.
    verse.text,
    fetchedVerses ?? null,
  );
  const plainText = verses.map((item) => item.text).join(" ");
  const language = verse.language as Language;
  const reference = localizeReference(verse.reference, language);
  return {
    id: verse.id,
    date: verse.date,
    reference,
    text: plainText || verse.text.replace(/\d+¶/g, "").replace(/\s+/g, " ").trim(),
    verses,
    language: verse.language,
    versionId: verse.versionId,
    versionCode: verse.version?.code ?? "",
    versionName: verse.version?.name,
    bookmarked,
    liturgicalTitle: liturgical?.title[verse.language] ?? liturgical?.title.en,
    source: (verse as Verse & { source?: string }).source ?? "open-bible-cache",
    questions: questions.map((question) => toQuestionResponse(question)),
  };
}

function pickRoundRobin<T>(groups: T[][], limit: number): T[] {
  const picked: T[] = [];
  let index = 0;
  while (picked.length < limit) {
    let added = false;
    for (const group of groups) {
      if (group[index]) {
        picked.push(group[index]);
        added = true;
        if (picked.length >= limit) {
          return picked;
        }
      }
    }
    if (!added) {
      break;
    }
    index += 1;
  }
  return picked;
}
