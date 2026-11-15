"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  fetchBibleTrivia,
  fetchDailyQuiz,
  fetchWeeklyTrivia,
  submitScore,
} from "@/lib/api";
import { useSettings } from "@/lib/settings-context";
import type { TriviaQuestion } from "@/lib/types";

const LETTERS = ["A", "B", "C", "D"];

type AgeBand = "under10" | "over10";

export function QuizView({
  kind,
}: {
  kind: "daily" | "weekly" | "bible";
}) {
  const { language, version, copy } = useSettings();
  const [ageBand, setAgeBand] = useState<AgeBand | null>(null);
  const [status, setStatus] = useState<"loading" | "error" | "empty" | "ready">(
    "loading",
  );
  const [questions, setQuestions] = useState<TriviaQuestion[]>([]);
  const [checkpointEvery, setCheckpointEvery] = useState(5);
  const [weekId, setWeekId] = useState<string | undefined>();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [checkpointCorrect, setCheckpointCorrect] = useState(0);
  const [showCheckpoint, setShowCheckpoint] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const load = useCallback(async () => {
    if (!ageBand) return;
    setStatus("loading");
    setIndex(0);
    setSelected(null);
    setCorrectCount(0);
    setCheckpointCorrect(0);
    setShowCheckpoint(false);
    setShowResults(false);
    setSpeaking(false);
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    try {
      const session =
        kind === "daily"
          ? await fetchDailyQuiz(language, version, ageBand)
          : kind === "weekly"
            ? await fetchWeeklyTrivia(language, ageBand)
            : await fetchBibleTrivia(language, ageBand);
      setQuestions(session.questions);
      setCheckpointEvery(session.checkpointEvery);
      setWeekId(session.weekStartDate);
      setStatus(session.questions.length ? "ready" : "empty");
    } catch {
      setStatus("error");
    }
  }, [ageBand, kind, language, version]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }, [index]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const question = questions[index];
  const isLast = questions.length > 0 && index >= questions.length - 1;
  const isCheckpoint =
    questions.length > 0 &&
    !isLast &&
    (index + 1) % checkpointEvery === 0;
  const checkpointRound = Math.floor(index / checkpointEvery) + 1;
  const checkpointTotal = Math.ceil(questions.length / checkpointEvery);
  const checkpointSize = Math.min(
    checkpointEvery,
    questions.length - (checkpointRound - 1) * checkpointEvery,
  );

  const scorePercent = useMemo(() => {
    const total = showCheckpoint ? checkpointSize : questions.length;
    const correct = showCheckpoint ? checkpointCorrect : correctCount;
    return total === 0 ? 0 : Math.round((correct / total) * 100);
  }, [
    checkpointCorrect,
    checkpointSize,
    correctCount,
    questions.length,
    showCheckpoint,
  ]);

  function selectAge(band: AgeBand) {
    setAgeBand(band);
  }

  function toggleQuestionAudio() {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      window.alert(copy.audioUnsupported);
      return;
    }
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    if (!question?.prompt) return;

    const utterance = new SpeechSynthesisUtterance(question.prompt);
    utterance.lang =
      language === "fr" ? "fr-FR" : language === "sw" ? "sw-KE" : "en-US";
    utterance.rate = 0.9;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  function selectOption(optionIndex: number) {
    if (selected !== null || !question) return;
    setSelected(optionIndex);
    if (optionIndex === question.correctIndex) {
      setCorrectCount((value) => value + 1);
      setCheckpointCorrect((value) => value + 1);
    }
  }

  async function advance() {
    if (selected === null) return;
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
    if (isLast) {
      setShowResults(true);
      if (kind === "weekly") {
        try {
          await submitScore({
            correct: correctCount,
            total: questions.length,
            language,
            weekId,
          });
        } catch {
          // Results still show if score upload fails.
        }
      }
      return;
    }
    if (isCheckpoint) {
      setShowCheckpoint(true);
      return;
    }
    setIndex((value) => value + 1);
    setSelected(null);
  }

  function continueAfterCheckpoint() {
    setShowCheckpoint(false);
    setCheckpointCorrect(0);
    setIndex((value) => value + 1);
    setSelected(null);
  }

  function replay() {
    setShowResults(false);
    void load();
  }

  function changeAgeGroup() {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
    setAgeBand(null);
    setQuestions([]);
    setShowResults(false);
    setShowCheckpoint(false);
    setIndex(0);
    setSelected(null);
    setCorrectCount(0);
    setCheckpointCorrect(0);
  }

  if (!ageBand) {
    return (
      <section className="mx-auto max-w-xl px-4 py-10">
        <div className="rounded-2xl bg-cream p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold">{copy.chooseAgeTitle}</h1>
          <p className="mt-3 leading-relaxed text-muted">
            {copy.chooseAgeSubtitle}
          </p>
          <div className="mt-8 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => selectAge("under10")}
              className="rounded-full bg-gold px-5 py-3 font-semibold text-navy-deep"
            >
              {copy.ageUnder10}
            </button>
            <button
              type="button"
              onClick={() => selectAge("over10")}
              className="rounded-full border border-parchment-dark bg-parchment px-5 py-3 font-semibold text-navy"
            >
              {copy.ageOver10}
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (status === "loading") {
    return (
      <p className="py-16 text-center text-muted">
        {kind === "bible" ? copy.loading : copy.generatingQuiz}
      </p>
    );
  }

  if (status === "error" || status === "empty") {
    return (
      <div className="py-16 text-center">
        <p className="text-muted">
          {status === "error" ? copy.errorNetwork : copy.emptyQuiz}
        </p>
        <button
          type="button"
          onClick={() => void load()}
          className="mt-4 rounded-full bg-gold px-5 py-2 font-semibold text-navy-deep"
        >
          {copy.retry}
        </button>
        <button
          type="button"
          onClick={changeAgeGroup}
          className="mt-3 block w-full text-sm font-semibold text-navy"
        >
          {copy.chooseAgeTitle}
        </button>
      </div>
    );
  }

  if (showResults || showCheckpoint) {
    const title = showCheckpoint ? copy.checkpointTitle : copy.quizResults;
    const correct = showCheckpoint ? checkpointCorrect : correctCount;
    const total = showCheckpoint ? checkpointSize : questions.length;
    const message =
      scorePercent >= 80
        ? copy.resultExcellent
        : scorePercent >= 50
          ? copy.resultGood
          : copy.resultEncourage;

    return (
      <section className="mx-auto max-w-xl px-4 py-8">
        <div className="rounded-2xl bg-cream p-8 text-center shadow-sm">
          <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border-8 border-gold text-2xl font-bold text-gold">
            {copy.percentage(scorePercent)}
          </div>
          <h1 className="mt-6 text-2xl font-bold">{title}</h1>
          {showCheckpoint ? (
            <p className="mt-2 text-sm text-muted">
              {copy.checkpointRound(checkpointRound, checkpointTotal)}
            </p>
          ) : null}
          <p className="mt-3 text-lg">{copy.yourScore(correct, total)}</p>
          {!showCheckpoint ? (
            <p className="mt-1 text-sm text-muted">
              {copy.overallScore(correctCount, questions.length)}
            </p>
          ) : null}
          <p className="mt-4 leading-relaxed">{message}</p>
        </div>
        <div className="mt-8 flex flex-col gap-3">
          {showCheckpoint ? (
            <button
              type="button"
              onClick={continueAfterCheckpoint}
              className="rounded-full bg-gold px-5 py-3 font-semibold text-navy-deep"
            >
              {copy.continueQuiz}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={replay}
                className="rounded-full bg-gold px-5 py-3 font-semibold text-navy-deep"
              >
                {copy.replay}
              </button>
              <button
                type="button"
                onClick={changeAgeGroup}
                className="rounded-full border border-parchment-dark px-5 py-3 font-semibold"
              >
                {copy.chooseAgeTitle}
              </button>
              <Link
                href="/"
                className="rounded-full border border-outline px-5 py-3 text-center font-semibold"
              >
                {copy.backHome}
              </Link>
            </>
          )}
        </div>
      </section>
    );
  }

  if (!question) {
    return <p className="py-16 text-center text-muted">{copy.emptyQuiz}</p>;
  }

  return (
    <section className="mx-auto max-w-xl px-4 py-6">
      <p className="text-sm font-semibold text-muted">
        {copy.questionCounter(index + 1, questions.length)}
      </p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-parchment-dark">
        <div
          className="h-full bg-gold"
          style={{ width: `${((index + (selected !== null ? 1 : 0)) / questions.length) * 100}%` }}
        />
      </div>
      <h1 className="mt-6 text-xl font-bold leading-snug">{question.prompt}</h1>
      {ageBand === "under10" ? (
        <button
          type="button"
          onClick={toggleQuestionAudio}
          className="mt-3 rounded-full border border-parchment-dark bg-cream px-4 py-2 text-sm font-semibold text-navy"
        >
          {speaking ? copy.stopListening : copy.listen}
        </button>
      ) : null}
      <ul className="mt-5 space-y-2">
        {question.options.map((option, optionIndex) => {
          const answered = selected !== null;
          const isCorrect = optionIndex === question.correctIndex;
          const isWrong = answered && optionIndex === selected && !isCorrect;
          return (
            <li key={`${question.id}-${optionIndex}`}>
              <button
                type="button"
                disabled={answered}
                onClick={() => selectOption(optionIndex)}
                className={`flex w-full items-center gap-3 rounded-2xl border px-3 py-3 text-left ${
                  answered && isCorrect
                    ? "border-correct bg-correct-bg text-correct"
                    : isWrong
                      ? "border-incorrect bg-incorrect-bg"
                      : "border-parchment-dark bg-cream"
                }`}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-sm font-bold text-gold-soft">
                  {LETTERS[optionIndex] ?? optionIndex + 1}
                </span>
                <span className="font-semibold">{option}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {selected !== null && question.explanation ? (
        <div className="mt-4 rounded-2xl border border-parchment-dark bg-cream p-4">
          <p className="font-bold">{copy.explanation}</p>
          <p className="mt-1 leading-relaxed">{question.explanation}</p>
        </div>
      ) : null}
      <button
        type="button"
        disabled={selected === null}
        onClick={() => void advance()}
        className="mt-6 w-full rounded-full bg-gold px-5 py-3 font-semibold text-navy-deep disabled:bg-parchment-dark disabled:text-muted"
      >
        {isLast || isCheckpoint ? copy.seeResults : copy.next}
      </button>
    </section>
  );
}
