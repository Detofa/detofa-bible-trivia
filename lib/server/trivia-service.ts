import { ClientContext } from "./context";
import { getIsoWeekEnd, getIsoWeekStart } from "./date";
import {
  TriviaQuestion,
  UserScore,
  VerseQuestion,
} from "./database/models";
import { AgeBand, isAgeBand, parseAgeBand } from "./age-band";
import { badRequest, notFound } from "./errors";
import { Language } from "./language";
import { QUIZ_CHECKPOINT_EVERY, QUIZ_MIN_QUESTIONS } from "./quiz-constants";
import { getWeekQuestions, VerseQuestionResponse } from "./verse-service";

export interface TriviaQuestionResponse extends VerseQuestionResponse {
  language: string;
  weekStartDate: string;
  weekEndDate: string;
}

export async function getWeeklyTrivia(
  context: ClientContext,
  weekStartDate?: string,
  ageBand: AgeBand = "over10",
) {
  const weekStart = weekStartDate || getIsoWeekStart();
  const weekEnd = getIsoWeekEnd(weekStart);

  let questions = await TriviaQuestion.findAll({
    where: {
      weekStartDate: weekStart,
      language: context.language,
      ageBand,
      status: "active",
    },
    order: [["createdAt", "ASC"]],
  });

  if (!questions.length && context.language !== Language.EN) {
    questions = await TriviaQuestion.findAll({
      where: {
        weekStartDate: weekStart,
        language: Language.EN,
        ageBand,
        status: "active",
      },
      order: [["createdAt", "ASC"]],
    });
  }

  if (questions.length >= QUIZ_MIN_QUESTIONS) {
    return {
      weekStartDate: weekStart,
      weekEndDate: questions[0].weekEndDate || weekEnd,
      language: questions[0].language,
      ageBand,
      questions: questions.map((q) => toTriviaResponse(q)),
      totalQuestions: questions.length,
      checkpointEvery: QUIZ_CHECKPOINT_EVERY,
    };
  }

  const generated = await getWeekQuestions(context, weekStart, ageBand);
  if (!generated.length) {
    throw notFound(
      `No weekly trivia found for week starting ${weekStart} (${context.language}).`,
    );
  }

  return {
    weekStartDate: weekStart,
    weekEndDate: weekEnd,
    language: context.language,
    ageBand,
    questions: generated.map((question) => ({
      ...question,
      language: context.language,
      weekStartDate: weekStart,
      weekEndDate: weekEnd,
    })),
    totalQuestions: generated.length,
    checkpointEvery: QUIZ_CHECKPOINT_EVERY,
  };
}

export async function submitAnswers(
  dto: {
    answers: Array<{ questionId: string; answer: string }>;
    weekStartDate?: string;
    language?: string;
    lang?: string;
    userId?: string;
  },
  context: ClientContext,
) {
  const questionIds = dto.answers.map((a) => a.questionId);
  const [triviaQuestions, verseQuestions] = await Promise.all([
    TriviaQuestion.findAll({ where: { id: questionIds } }),
    VerseQuestion.findAll({ where: { id: questionIds } }),
  ]);
  const questions = [...triviaQuestions, ...verseQuestions];

  if (!questions.length) {
    throw badRequest("None of the submitted question IDs exist.");
  }

  const byId = new Map(questions.map((q) => [q.id, q]));
  let correct = 0;
  const details = dto.answers.map((answer) => {
    const question = byId.get(answer.questionId);
    if (!question) {
      return {
        questionId: answer.questionId,
        correct: false,
        reason: "unknown_question",
      };
    }
    const isCorrect = answersMatch(answer.answer, question);
    if (isCorrect) {
      correct += 1;
    }
    return {
      questionId: answer.questionId,
      correct: isCorrect,
      correctAnswer: question.correctAnswer,
      explanation: question.explanation,
    };
  });

  const firstTrivia = triviaQuestions[0];
  const weekStart =
    dto.weekStartDate || firstTrivia?.weekStartDate || getIsoWeekStart();
  const language =
    (dto.language as Language) ||
    (dto.lang as Language) ||
    context.language;
  const total = dto.answers.length;

  const saved = await UserScore.create({
    userId: dto.userId || "anonymous",
    score: correct,
    total,
    weekStartDate: weekStart,
    language,
    completedAt: new Date(),
  });

  return {
    id: saved.id,
    userId: saved.userId,
    score: correct,
    total,
    percentage: total === 0 ? 0 : Math.round((correct / total) * 100),
    weekStartDate: weekStart,
    language,
    completedAt: saved.completedAt,
    details,
  };
}

export async function submitScore(
  dto: {
    correct: number;
    total: number;
    percentage?: number;
    languageCode?: string;
    language?: string;
    weekId?: string;
    weekStartDate?: string;
    userId?: string;
  },
  context: ClientContext,
) {
  if (dto.correct > dto.total) {
    throw badRequest("correct cannot exceed total.");
  }

  const weekStart = dto.weekStartDate || dto.weekId || getIsoWeekStart();
  const language =
    (dto.languageCode as Language) ||
    (dto.language as Language) ||
    context.language;

  const saved = await UserScore.create({
    userId: dto.userId || "anonymous",
    score: dto.correct,
    total: dto.total,
    weekStartDate: weekStart,
    language,
    completedAt: new Date(),
  });

  return {
    id: saved.id,
    userId: saved.userId,
    score: saved.score,
    total: saved.total,
    percentage:
      dto.percentage ??
      (saved.total === 0
        ? 0
        : Math.round((saved.score / saved.total) * 100)),
    weekStartDate: saved.weekStartDate,
    language: saved.language,
    completedAt: saved.completedAt,
  };
}

function answersMatch(
  submitted: string,
  question: { options: string[]; correctAnswer: string },
): boolean {
  const normalized = submitted.trim().toLowerCase();
  if (question.correctAnswer.trim().toLowerCase() === normalized) {
    return true;
  }

  const index = question.options.findIndex(
    (option) => option.trim().toLowerCase() === normalized,
  );
  if (index >= 0) {
    return correctIndex(question) === index;
  }

  const asNumber = Number(submitted);
  if (Number.isInteger(asNumber)) {
    return correctIndex(question) === asNumber;
  }

  return false;
}

function correctIndex(question: {
  options: string[];
  correctAnswer: string;
}): number {
  const found = question.options.findIndex(
    (option) =>
      option.trim().toLowerCase() ===
      question.correctAnswer.trim().toLowerCase(),
  );
  return found >= 0 ? found : 0;
}

function toTriviaResponse(question: TriviaQuestion): TriviaQuestionResponse {
  return {
    id: question.id,
    prompt: question.question,
    question: question.question,
    options: question.options,
    correctAnswer: question.correctAnswer,
    correctIndex: correctIndex(question),
    explanation: question.explanation,
    ageBand: (() => {
      const parsed = parseAgeBand(question.ageBand, "over10");
      return isAgeBand(question.ageBand) ||
        question.ageBand === "under15" ||
        question.ageBand === "over15"
        ? parsed
        : undefined;
    })(),
    language: question.language,
    weekStartDate: question.weekStartDate,
    weekEndDate: question.weekEndDate,
  };
}
