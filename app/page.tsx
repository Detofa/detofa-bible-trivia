"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AppHeader } from "@/components/AppHeader";
import { VerseCard } from "@/components/VerseCard";
import { bookmarkVerse, fetchVerseOfTheDay } from "@/lib/api";
import { useSettings } from "@/lib/settings-context";
import type { Verse } from "@/lib/types";

function todayDateOnly(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDisplayDate(dateOnly: string, language: string): string {
  const [year, month, day] = dateOnly.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat(language === "sw" ? "sw" : language, {
    dateStyle: "full",
  }).format(date);
}

export default function HomePage() {
  const { language, version, copy, ready } = useSettings();
  const [selectedDate, setSelectedDate] = useState(todayDateOnly);
  const settingsKey = `${language}:${version}`;
  const [prevSettingsKey, setPrevSettingsKey] = useState(settingsKey);
  if (settingsKey !== prevSettingsKey) {
    setPrevSettingsKey(settingsKey);
    setSelectedDate(todayDateOnly());
  }
  const [verse, setVerse] = useState<Verse | null>(null);
  const [status, setStatus] = useState<"loading" | "error" | "empty" | "ready">(
    "loading",
  );
  const [error, setError] = useState<string | null>(null);
  const today = todayDateOnly();

  const load = useCallback(async () => {
    if (!ready) return;
    setStatus("loading");
    setError(null);
    try {
      const next = await fetchVerseOfTheDay(language, version, selectedDate);
      setVerse(next);
      setStatus(next.text ? "ready" : "empty");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : copy.errorGeneric);
      setStatus("error");
    }
  }, [copy.errorGeneric, language, ready, selectedDate, version]);

  useEffect(() => {
    void load();
  }, [load]);

  const displayDate = useMemo(
    () => formatDisplayDate(selectedDate, language),
    [language, selectedDate],
  );

  const isToday = selectedDate === today;

  async function onBookmark() {
    if (!verse) return;
    await bookmarkVerse(verse.id, language);
    setVerse({ ...verse, bookmarked: true });
    window.alert(copy.bookmarkSaved);
  }

  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto max-w-xl px-4 py-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <p className="text-2xl font-bold">{displayDate}</p>
          <label className="flex flex-col gap-1 text-sm text-muted">
            <span className="sr-only">{copy.pickVerseDate}</span>
            <input
              type="date"
              value={selectedDate}
              onChange={(event) => {
                const next = event.target.value;
                if (next) setSelectedDate(next);
              }}
              aria-label={copy.pickVerseDate}
              className="rounded-xl border border-parchment-dark bg-cream px-3 py-2 text-sm font-semibold text-navy"
            />
          </label>
        </div>
        <p className="mt-1 text-muted">{copy.verseOfTheDay}</p>
        <div className="mt-4">
          {status === "loading" ? (
            <p className="rounded-2xl bg-cream p-8 text-center text-muted">
              {copy.loading}
            </p>
          ) : null}
          {status === "error" ? (
            <div className="rounded-2xl bg-cream p-8 text-center">
              <p>{copy.errorNetwork}</p>
              {error ? <p className="mt-2 text-xs text-incorrect">{error}</p> : null}
              <button
                type="button"
                onClick={() => void load()}
                className="mt-4 rounded-full bg-gold px-5 py-2 font-semibold text-navy-deep"
              >
                {copy.retry}
              </button>
            </div>
          ) : null}
          {status === "empty" ? (
            <p className="rounded-2xl bg-cream p-8 text-center">{copy.emptyVerse}</p>
          ) : null}
          {status === "ready" && verse ? (
            <VerseCard verse={verse} onBookmark={() => void onBookmark()} />
          ) : null}
        </div>

        {verse && isToday ? (
          <TriviaBanner
            title={copy.dailyTriviaTitle}
            subtitle={copy.dailyTriviaSubtitle}
            action={copy.startDailyQuiz}
            href="/quiz/daily"
          />
        ) : null}
        <TriviaBanner
          title={copy.weeklyTriviaTitle}
          subtitle={copy.weeklyTriviaSubtitle}
          action={copy.startChallenge}
          href="/quiz/weekly"
        />
        <TriviaBanner
          title={copy.bibleTriviaTitle}
          subtitle={copy.bibleTriviaSubtitle}
          action={copy.startBibleTrivia}
          href="/quiz/bible"
        />
      </main>
    </div>
  );
}

function TriviaBanner({
  title,
  subtitle,
  action,
  href,
}: {
  title: string;
  subtitle: string;
  action: string;
  href: string;
}) {
  return (
    <section className="mt-5 rounded-2xl bg-navy p-5 text-gold-soft">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/20 text-xl">
        ✝
      </div>
      <h2 className="mt-4 text-xl font-bold">{title}</h2>
      <p className="mt-2 leading-relaxed text-gold-soft/90">{subtitle}</p>
      <Link
        href={href}
        className="mt-5 inline-block rounded-full bg-gold px-5 py-2.5 font-semibold text-navy-deep"
      >
        {action}
      </Link>
    </section>
  );
}
