import { Op, WhereOptions } from "sequelize";
import { TriviaQuestion, Verse, VerseQuestion } from "./database/models";
import { isValidDateOnly } from "./date";
import { badRequest, notFound } from "./errors";
import { Language } from "./language";
import {
  isQuestionModerationStatus,
  type QuestionModerationStatus,
} from "./moderation";

export type AdminQuestionKind = "trivia" | "verse";

export type AdminQuestionItem = {
  id: string;
  kind: AdminQuestionKind;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  language: string;
  status: QuestionModerationStatus;
  weekStartDate?: string;
  weekEndDate?: string;
  verseId?: string;
  verseReference?: string;
  verseDate?: string;
  createdAt?: string;
};

export async function listAdminQuestions(filters: {
  kind?: "all" | AdminQuestionKind;
  status?: QuestionModerationStatus | "all";
  language?: Language | "all";
  search?: string;
  from?: string;
  to?: string;
  limit?: number;
}): Promise<{ questions: AdminQuestionItem[]; total: number }> {
  const kind = filters.kind ?? "all";
  const status = filters.status ?? "all";
  const language = filters.language ?? "all";
  const limit = Math.min(Math.max(filters.limit ?? 200, 1), 500);
  const search = filters.search?.trim().toLowerCase() ?? "";
  const from = normalizeFilterDate(filters.from);
  const to = normalizeFilterDate(filters.to);

  if (from && to && from > to) {
    throw badRequest("`from` must be on or before `to`.");
  }

  const whereBase: WhereOptions = {};
  if (status !== "all") {
    whereBase.status = status;
  }
  if (language !== "all") {
    whereBase.language = language;
  }

  const [triviaRows, verseRows] = await Promise.all([
    kind === "verse"
      ? Promise.resolve([] as TriviaQuestion[])
      : loadTrivia(whereBase, from, to, limit),
    kind === "trivia"
      ? Promise.resolve([] as VerseQuestion[])
      : loadVerseQuestions(whereBase, from, to, limit),
  ]);

  let questions: AdminQuestionItem[] = [
    ...triviaRows.map(toTriviaAdminItem),
    ...verseRows.map(toVerseAdminItem),
  ];

  if (search) {
    questions = questions.filter((item) => {
      const haystack = [
        item.question,
        item.correctAnswer,
        item.explanation,
        item.verseReference ?? "",
        item.verseDate ?? "",
        item.weekStartDate ?? "",
        ...(item.options ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(search);
    });
  }

  questions.sort((a, b) => {
    const left = contentDate(a);
    const right = contentDate(b);
    if (left !== right) return right.localeCompare(left);
    return (b.createdAt ?? "").localeCompare(a.createdAt ?? "");
  });

  const sliced = questions.slice(0, limit);
  return { questions: sliced, total: sliced.length };
}

async function loadTrivia(
  whereBase: WhereOptions,
  from: string | undefined,
  to: string | undefined,
  limit: number,
): Promise<TriviaQuestion[]> {
  const weekOverlap: WhereOptions[] = [];
  if (from) weekOverlap.push({ weekEndDate: { [Op.gte]: from } });
  if (to) weekOverlap.push({ weekStartDate: { [Op.lte]: to } });

  const where: WhereOptions = {
    ...whereBase,
    ...(weekOverlap.length ? { [Op.and]: weekOverlap } : {}),
  };

  return TriviaQuestion.findAll({
    where,
    order: [
      ["weekStartDate", "DESC"],
      ["createdAt", "DESC"],
    ],
    // Date ranges can span many weeks; still bound the query.
    limit: from || to ? Math.min(limit * 10, 2000) : limit,
  });
}

async function loadVerseQuestions(
  whereBase: WhereOptions,
  from: string | undefined,
  to: string | undefined,
  limit: number,
): Promise<VerseQuestion[]> {
  // Resolve matching verse IDs first so createdAt LIMIT cannot hide days in-range.
  const verseWhere: WhereOptions = {};
  if (from && to) {
    verseWhere.date = { [Op.between]: [from, to] };
  } else if (from) {
    verseWhere.date = { [Op.gte]: from };
  } else if (to) {
    verseWhere.date = { [Op.lte]: to };
  }

  let verseIds: string[] | undefined;
  if (from || to) {
    const verses = await Verse.findAll({
      attributes: ["id"],
      where: verseWhere,
    });
    verseIds = verses.map((row) => row.id);
    if (!verseIds.length) {
      return [];
    }
  }

  const where: WhereOptions = {
    ...whereBase,
    ...(verseIds ? { verseId: { [Op.in]: verseIds } } : {}),
  };

  return VerseQuestion.findAll({
    where,
    include: [{ model: Verse, required: true }],
    order: [
      [{ model: Verse, as: "verse" }, "date", "DESC"],
      ["createdAt", "DESC"],
    ],
    limit: from || to ? Math.min(limit * 10, 2000) : limit,
  });
}

function normalizeFilterDate(value?: string): string | undefined {
  const trimmed = value?.trim();
  if (!trimmed) return undefined;
  if (!isValidDateOnly(trimmed)) {
    throw badRequest("Dates must use YYYY-MM-DD.");
  }
  return trimmed;
}

function contentDate(item: AdminQuestionItem): string {
  return (
    item.verseDate ||
    item.weekStartDate ||
    item.createdAt?.slice(0, 10) ||
    ""
  );
}

export async function updateQuestionStatus(input: {
  id: string;
  kind?: AdminQuestionKind;
  status: QuestionModerationStatus;
}): Promise<AdminQuestionItem> {
  if (!isQuestionModerationStatus(input.status)) {
    throw badRequest("status must be active, censored, or eliminated.");
  }
  const kind = input.kind ?? (await detectKind(input.id));
  if (kind === "trivia") {
    const question = await TriviaQuestion.findByPk(input.id);
    if (!question) throw notFound("Trivia question not found.");
    question.status = input.status;
    await question.save();
    return toTriviaAdminItem(question);
  }

  const question = await VerseQuestion.findByPk(input.id, {
    include: [{ model: Verse, required: false }],
  });
  if (!question) throw notFound("Verse question not found.");
  question.status = input.status;
  await question.save();
  return toVerseAdminItem(question);
}

export async function deleteAdminQuestion(input: {
  id: string;
  kind?: AdminQuestionKind;
}): Promise<void> {
  const kind = input.kind ?? (await detectKind(input.id));
  const question =
    kind === "trivia"
      ? await TriviaQuestion.findByPk(input.id)
      : await VerseQuestion.findByPk(input.id);
  if (!question) {
    throw notFound(
      kind === "trivia"
        ? "Trivia question not found."
        : "Verse question not found.",
    );
  }
  await question.destroy();
}

async function detectKind(id: string): Promise<AdminQuestionKind> {
  const trivia = await TriviaQuestion.findByPk(id);
  if (trivia) return "trivia";
  const verse = await VerseQuestion.findByPk(id);
  if (verse) return "verse";
  throw notFound("Question not found.");
}

function toTriviaAdminItem(question: TriviaQuestion): AdminQuestionItem {
  return {
    id: question.id,
    kind: "trivia",
    question: question.question,
    options: question.options ?? [],
    correctAnswer: question.correctAnswer,
    explanation: question.explanation,
    language: question.language,
    status: normalizeStatus(question.status),
    weekStartDate: question.weekStartDate,
    weekEndDate: question.weekEndDate,
    createdAt:
      question.createdAt?.toISOString?.() ?? String(question.createdAt ?? ""),
  };
}

function toVerseAdminItem(question: VerseQuestion): AdminQuestionItem {
  const verseDate = normalizeStoredDate(question.verse?.date);
  return {
    id: question.id,
    kind: "verse",
    question: question.question,
    options: question.options ?? [],
    correctAnswer: question.correctAnswer,
    explanation: question.explanation,
    language: question.language,
    status: normalizeStatus(question.status),
    verseId: question.verseId,
    verseReference: question.verse?.reference,
    verseDate,
    createdAt:
      question.createdAt?.toISOString?.() ?? String(question.createdAt ?? ""),
  };
}

function normalizeStoredDate(value: unknown): string | undefined {
  if (!value) return undefined;
  if (typeof value === "string") {
    return value.slice(0, 10);
  }
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    const year = value.getFullYear();
    const month = String(value.getMonth() + 1).padStart(2, "0");
    const day = String(value.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  return String(value).slice(0, 10);
}

function normalizeStatus(
  status: string | null | undefined,
): QuestionModerationStatus {
  if (status === "censored" || status === "eliminated") return status;
  return "active";
}
