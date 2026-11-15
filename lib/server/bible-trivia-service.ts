import { createHash } from "crypto";
import { AgeBand } from "./age-band";
import { generateHardBibleTriviaBank } from "./bible-trivia/hard-generator";
import { ClientContext } from "./context";
import { notFound } from "./errors";
import { Language } from "./language";
import {
  BIBLE_TRIVIA_SESSION_SIZE,
  QUIZ_CHECKPOINT_EVERY,
} from "./quiz-constants";
import type { TriviaQuestionResponse } from "./trivia-service";

type BankCache = {
  language: Language;
  questions: TriviaQuestionResponse[];
};

const bankCache: { current?: BankCache } = {};

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function stableId(key: string, language: Language): string {
  const hex = createHash("sha1")
    .update(`bible-trivia-hard:${key}:${language}`)
    .digest("hex")
    .slice(0, 32);
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20, 32)}`;
}

function loadBank(language: Language): TriviaQuestionResponse[] {
  if (bankCache.current?.language === language) {
    return bankCache.current.questions;
  }

  const generated = generateHardBibleTriviaBank(language, "over10");
  const questions = generated.map((row) => ({
    id: stableId(row.key, language),
    prompt: row.question,
    question: row.question,
    options: [...row.options],
    correctAnswer: row.correctAnswer,
    correctIndex: Math.max(
      0,
      row.options.findIndex(
        (option) =>
          option.trim().toLowerCase() ===
          row.correctAnswer.trim().toLowerCase(),
      ),
    ),
    explanation: row.explanation,
    ageBand: "over10" as AgeBand,
    language,
    weekStartDate: "",
    weekEndDate: "",
  }));

  bankCache.current = { language, questions };
  return questions;
}

export async function getBibleTrivia(
  context: ClientContext,
  ageBand: AgeBand = "over10",
  limit = BIBLE_TRIVIA_SESSION_SIZE,
) {
  const language = context.language;
  const pool = loadBank(language);
  if (pool.length < 10_000) {
    throw notFound(
      `Bible trivia bank too small (${pool.length}); expected at least 10000 hard questions.`,
    );
  }

  const size = Math.max(
    1,
    Math.min(limit, pool.length, BIBLE_TRIVIA_SESSION_SIZE),
  );

  const withShuffledOptions = shuffle(pool)
    .slice(0, size)
    .map((question) => {
      const options = shuffle([...question.options]);
      const correctIndex = Math.max(
        0,
        options.findIndex(
          (option) =>
            option.trim().toLowerCase() ===
            (question.correctAnswer ?? "").trim().toLowerCase(),
        ),
      );
      return {
        ...question,
        ageBand,
        options,
        correctIndex,
      };
    });

  return {
    kind: "bible" as const,
    language,
    ageBand,
    bankSize: pool.length,
    questions: withShuffledOptions,
    totalQuestions: withShuffledOptions.length,
    checkpointEvery: QUIZ_CHECKPOINT_EVERY,
  };
}
