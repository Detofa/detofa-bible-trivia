"use client";

import { useEffect, useMemo, useState } from "react";
import {
  fetchRelatedVerses,
  type RelatedVerseItem,
} from "@/lib/api";
import { useSettings } from "@/lib/settings-context";
import type { DailyReading, Verse } from "@/lib/types";
import { buildVerseSegments } from "@/lib/verse-segments";

export function VerseCard({
  verse,
  onBookmark,
}: {
  verse: Verse;
  onBookmark: () => void;
}) {
  const { language, version, copy } = useSettings();
  const [expanded, setExpanded] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [showRelated, setShowRelated] = useState(false);
  const [relatedStatus, setRelatedStatus] = useState<
    "idle" | "loading" | "ready" | "error"
  >("idle");
  const [related, setRelated] = useState<RelatedVerseItem[]>([]);
  const [relatedTheme, setRelatedTheme] = useState("");

  const segments = useMemo(
    () =>
      verse.verses?.length
        ? verse.verses
        : buildVerseSegments(verse.reference, verse.text),
    [verse.reference, verse.text, verse.verses],
  );

  const previewCount = 2;
  const isLong = segments.length > previewCount || verse.text.length > 220;
  const visibleSegments =
    !expanded && isLong ? segments.slice(0, previewCount) : segments;

  const spokenText = useMemo(() => {
    const body = segments.map((item) => item.text).join(" ");
    const title = verse.liturgicalTitle
      ? `${verse.liturgicalTitle}. `
      : "";
    return `${title}${verse.reference}. ${body}`;
  }, [segments, verse.liturgicalTitle, verse.reference]);

  const shareText = verse.liturgicalTitle
    ? `"${verse.text}" — ${verse.reference}\n${verse.liturgicalTitle}`
    : `"${verse.text}" — ${verse.reference}`;

  async function copyVerse() {
    await navigator.clipboard.writeText(shareText);
    window.alert(copy.copiedToClipboard);
  }

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    // Stop audio when the daily verse changes.
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
    setShowRelated(false);
    setRelated([]);
    setRelatedStatus("idle");
    setRelatedTheme("");
  }, [verse.id, verse.reference]);

  function toggleAudio() {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      window.alert(copy.audioUnsupported);
      return;
    }

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.lang =
      language === "fr" ? "fr-FR" : language === "sw" ? "sw-KE" : "en-US";
    utterance.rate = 0.95;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  async function toggleRelated() {
    if (showRelated) {
      setShowRelated(false);
      return;
    }

    setShowRelated(true);
    if (relatedStatus === "ready" || relatedStatus === "loading") {
      return;
    }

    setRelatedStatus("loading");
    try {
      const payload = await fetchRelatedVerses(language, version, {
        reference: verse.reference,
        date: verse.date,
      });
      setRelated(payload.related);
      setRelatedTheme(payload.theme);
      setRelatedStatus(payload.related.length ? "ready" : "error");
    } catch {
      setRelated([]);
      setRelatedStatus("error");
    }
  }

  return (
    <article className="rounded-2xl bg-cream p-5 shadow-sm">
      {verse.liturgicalTitle ? (
        <p className="mt-2 inline-block rounded-full bg-gold-soft px-3 py-1 text-xs text-navy-deep">
          {verse.liturgicalTitle}
        </p>
      ) : null}

      {verse.readings ? (
        <div className="mt-4 space-y-5">
          <ReadingSection
            reading={verse.readings.first}
            label={copy.firstReading}
          />
          {verse.readings.second ? (
            <ReadingSection
              reading={verse.readings.second}
              label={copy.secondReading}
            />
          ) : (
            <section>
              <h2 className="text-sm font-bold text-gold">
                {copy.secondReading}
              </h2>
              <p className="mt-1 text-sm text-muted">
                {copy.secondReadingUnavailable}
              </p>
            </section>
          )}
          <ReadingSection
            reading={verse.readings.gospel}
            label={copy.gospelReading}
          />
        </div>
      ) : (
        <>
          <p className="text-sm font-bold tracking-wide text-gold">
            {verse.reference}
          </p>
          <div className="mt-4 space-y-3">
            {visibleSegments.map((segment) => (
              <p
                key={`${segment.number}-${segment.text.slice(0, 24)}`}
                className="text-lg leading-relaxed"
              >
                <sup className="mr-1.5 align-super text-xs font-bold text-gold">
                  {segment.number}
                </sup>
                <span className="italic">{segment.text}</span>
              </p>
            ))}
          </div>
          {isLong ? (
            <button
              type="button"
              className="mt-3 text-sm font-semibold text-navy"
              onClick={() => setExpanded((value) => !value)}
            >
              {expanded ? copy.readLess : copy.readMore}
            </button>
          ) : null}
        </>
      )}

      <div className="mt-4 flex flex-wrap gap-2 border-t border-parchment-dark pt-3">
        <button
          type="button"
          onClick={toggleAudio}
          className="inline-flex min-w-34 flex-1 items-center justify-center gap-2 rounded-full bg-navy px-4 py-2.5 text-sm font-semibold text-gold-soft"
        >
          <span aria-hidden="true">{speaking ? "■" : "▶"}</span>
          {speaking ? copy.stopListening : copy.listen}
        </button>
        <button
          type="button"
          onClick={() => void toggleRelated()}
          className="inline-flex min-w-34 flex-1 items-center justify-center gap-2 rounded-full bg-gold px-4 py-2.5 text-sm font-semibold text-navy-deep"
          aria-expanded={showRelated}
        >
          {showRelated ? copy.relatedHide : copy.relatedVerses}
        </button>
        <button
          type="button"
          className="flex-1 py-2 text-sm font-semibold"
          onClick={() => void copyVerse()}
        >
          {copy.copy}
        </button>
        <button
          type="button"
          className="flex-1 py-2 text-sm font-semibold text-gold"
          onClick={onBookmark}
        >
          {verse.bookmarked ? copy.bookmarked : copy.bookmark}
        </button>
      </div>

      {showRelated ? (
        <RelatedPanel
          status={relatedStatus}
          theme={relatedTheme}
          items={related}
          loadingLabel={copy.relatedLoading}
          emptyLabel={copy.relatedEmpty}
          subtitle={copy.relatedVersesSubtitle}
        />
      ) : null}
    </article>
  );
}

function ReadingSection({
  reading,
  label,
}: {
  reading: DailyReading;
  label: string;
}) {
  const { copy } = useSettings();
  const [expanded, setExpanded] = useState(false);
  const segments = reading.verses.length
    ? reading.verses
    : buildVerseSegments(reading.reference, reading.text);
  const isLong = segments.length > 2 || reading.text.length > 220;
  const visibleSegments = !expanded && isLong ? segments.slice(0, 2) : segments;

  return (
    <section>
      <h2 className="text-sm font-bold text-gold">{label}</h2>
      <p className="mt-1 text-sm font-semibold text-navy">
        {reading.reference}
      </p>
      <div className="mt-2 space-y-2">
        {visibleSegments.map((segment) => (
          <p
            key={`${reading.type}-${segment.number}-${segment.text.slice(0, 24)}`}
            className="text-base leading-relaxed"
          >
            <sup className="mr-1.5 align-super text-xs font-bold text-gold">
              {segment.number}
            </sup>
            <span className="italic">{segment.text}</span>
          </p>
        ))}
      </div>
      {isLong ? (
        <button
          type="button"
          className="mt-2 text-sm font-semibold text-navy"
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? copy.readLess : copy.readMore}
        </button>
      ) : null}
    </section>
  );
}

function RelatedPanel({
  status,
  theme,
  items,
  loadingLabel,
  emptyLabel,
  subtitle,
}: {
  status: "idle" | "loading" | "ready" | "error";
  theme: string;
  items: RelatedVerseItem[];
  loadingLabel: string;
  emptyLabel: string;
  subtitle: string;
}) {
  return (
    <div className="mt-4 rounded-xl border border-parchment-dark bg-parchment/60 p-4">
      <p className="text-sm leading-relaxed text-muted">{subtitle}</p>
      {theme ? (
        <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-gold">
          {theme}
        </p>
      ) : null}

      {status === "loading" ? (
        <p className="mt-4 text-sm text-muted">{loadingLabel}</p>
      ) : null}

      {status === "error" || (status === "ready" && items.length === 0) ? (
        <p className="mt-4 text-sm text-muted">{emptyLabel}</p>
      ) : null}

      {status === "ready" && items.length > 0 ? (
        <ul className="mt-4 space-y-4">
          {items.map((item) => (
            <li
              key={`${item.reference}-${item.kind}`}
              className="rounded-lg bg-cream p-3"
            >
              <p className="text-sm font-bold text-gold">
                {item.displayReference || item.reference}
              </p>
              {item.reason ? (
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {item.reason}
                </p>
              ) : null}
              <div className="mt-2 space-y-2">
                {(item.verses.length
                  ? item.verses
                  : [{ number: 0, text: item.text }]
                ).map((segment) => (
                  <p
                    key={`${item.reference}-${segment.number}-${segment.text.slice(0, 20)}`}
                    className="text-sm leading-relaxed text-navy"
                  >
                    {segment.number > 0 ? (
                      <sup className="mr-1.5 align-super text-[0.65rem] font-bold text-gold">
                        {segment.number}
                      </sup>
                    ) : null}
                    <span className="italic">{segment.text}</span>
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
