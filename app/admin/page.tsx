"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { hasPermission } from "@/lib/auth-types";
import { AdminNavigation } from "@/components/AdminNavigation";
import { AppHeader } from "@/components/AppHeader";
import {
  deleteAdminQuestion,
  fetchAdminQuestions,
  fetchMe,
  logoutAccount,
  updateAdminQuestionStatus,
  type AdminQuestion,
  type AuthUser,
} from "@/lib/auth-client";

type StatusFilter = "all" | "active" | "censored" | "eliminated";
type KindFilter = "all" | "trivia" | "verse";

export default function AdminPage() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authStatus, setAuthStatus] = useState<"loading" | "ready" | "denied">(
    "loading",
  );
  const [questions, setQuestions] = useState<AdminQuestion[]>([]);
  const [listStatus, setListStatus] = useState<"idle" | "loading" | "error">(
    "loading",
  );
  const [error, setError] = useState<string | null>(null);
  const [kind, setKind] = useState<KindFilter>("all");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [language, setLanguage] = useState<"all" | "en" | "fr" | "sw">("all");
  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const canApproveQuestions =
    user !== null &&
    hasPermission(user.role, user.permissions, "approve_questions");
  const canDeleteQuestions =
    user !== null &&
    hasPermission(user.role, user.permissions, "delete_questions");
  const canReviewQuestions = canApproveQuestions || canDeleteQuestions;

  useEffect(() => {
    void (async () => {
      try {
        const me = await fetchMe();
        if (!me || me.role === "user") {
          setAuthStatus("denied");
          return;
        }
        setUser(me);
        setAuthStatus("ready");
      } catch {
        setAuthStatus("denied");
      }
    })();
  }, []);

  useEffect(() => {
    if (authStatus !== "ready" || !user || !canReviewQuestions) return;
    let active = true;
    void fetchAdminQuestions({
      kind,
      status,
      language,
      search: search.trim() || undefined,
      from: fromDate || undefined,
      to: toDate || undefined,
    })
      .then((rows) => {
        if (!active) return;
        setQuestions(rows);
        setError(null);
        setListStatus("idle");
      })
      .catch((caught: unknown) => {
        if (!active) return;
        setError(
          caught instanceof Error ? caught.message : "Failed to load questions.",
        );
        setListStatus("error");
      });
    return () => {
      active = false;
    };
  }, [
    authStatus,
    canReviewQuestions,
    fromDate,
    kind,
    language,
    search,
    status,
    toDate,
    user,
  ]);

  async function setQuestionStatus(
    question: AdminQuestion,
    next: AdminQuestion["status"],
  ) {
    setBusyId(question.id);
    setError(null);
    try {
      const updated = await updateAdminQuestionStatus({
        id: question.id,
        kind: question.kind,
        status: next,
      });
      setQuestions((rows) =>
        rows.map((row) => (row.id === updated.id ? { ...row, ...updated } : row)),
      );
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Could not update question.",
      );
    } finally {
      setBusyId(null);
    }
  }

  async function deleteQuestion(question: AdminQuestion) {
    if (!window.confirm("Delete this question permanently?")) return;
    setBusyId(question.id);
    setError(null);
    try {
      await deleteAdminQuestion({ id: question.id, kind: question.kind });
      setQuestions((rows) => rows.filter((row) => row.id !== question.id));
    } catch (caught) {
      setError(
        caught instanceof Error ? caught.message : "Could not delete question.",
      );
    } finally {
      setBusyId(null);
    }
  }

  async function onLogout() {
    await logoutAccount();
    router.push("/login");
    router.refresh();
  }

  if (authStatus === "loading") {
    return (
      <div className="min-h-screen">
        <AppHeader title="Admin" />
        <main className="mx-auto max-w-3xl px-4 py-8 text-muted">Loading…</main>
      </div>
    );
  }

  if (authStatus === "denied") {
    return (
      <div className="min-h-screen">
        <AppHeader title="Admin" />
        <main className="mx-auto max-w-xl px-4 py-8">
          <div className="rounded-2xl bg-cream p-6 text-center">
            <h1 className="text-xl font-bold">Admin access required</h1>
            <p className="mt-2 text-sm text-muted">
              Sign in with an admin account or a sub-admin account with question
              permissions.
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <Link
                href="/login"
                className="rounded-full bg-gold px-5 py-2 font-semibold text-navy-deep"
              >
                Sign in
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-navy px-5 py-2 font-semibold text-gold-soft"
              >
                Register
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <AppHeader title="Admin" />
      <main className="mx-auto max-w-3xl px-4 py-6">
        {user ? <AdminNavigation user={user} /> : null}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link href="/" className="text-sm font-semibold text-navy">
              ← Home
            </Link>
            <h1 className="mt-2 text-2xl font-bold">Question moderation</h1>
            <p className="mt-1 text-sm text-muted">
              Signed in as {user?.name} ({user?.email}) · {user?.role}
            </p>
          </div>
          <button
            type="button"
            onClick={() => void onLogout()}
            className="rounded-full bg-navy px-4 py-2 text-sm font-semibold text-gold-soft"
          >
            Sign out
          </button>
        </div>

        {canReviewQuestions ? (
        <section className="mt-5 grid gap-3 rounded-2xl bg-cream p-4 sm:grid-cols-2 lg:grid-cols-3">
          <label className="text-sm font-semibold">
            Kind
            <select
              value={kind}
              onChange={(event) => setKind(event.target.value as KindFilter)}
              className="mt-1 w-full rounded-xl border border-parchment-dark bg-parchment px-3 py-2"
            >
              <option value="all">All</option>
              <option value="verse">Daily verse quiz</option>
              <option value="trivia">Weekly trivia</option>
            </select>
          </label>
          <label className="text-sm font-semibold">
            Status
            <select
              value={status}
              onChange={(event) =>
                setStatus(event.target.value as StatusFilter)
              }
              className="mt-1 w-full rounded-xl border border-parchment-dark bg-parchment px-3 py-2"
            >
              <option value="all">All</option>
              <option value="active">Active</option>
              <option value="censored">Censored</option>
              <option value="eliminated">Eliminated</option>
            </select>
          </label>
          <label className="text-sm font-semibold">
            Language
            <select
              value={language}
              onChange={(event) =>
                setLanguage(event.target.value as "all" | "en" | "fr" | "sw")
              }
              className="mt-1 w-full rounded-xl border border-parchment-dark bg-parchment px-3 py-2"
            >
              <option value="all">All</option>
              <option value="en">English</option>
              <option value="fr">French</option>
              <option value="sw">Swahili</option>
            </select>
          </label>
          <label className="text-sm font-semibold">
            From date
            <input
              type="date"
              value={fromDate}
              onChange={(event) => {
                const next = event.target.value;
                setFromDate(next);
                if (toDate && next && toDate < next) {
                  setToDate(next);
                }
              }}
              className="mt-1 w-full rounded-xl border border-parchment-dark bg-parchment px-3 py-2"
            />
          </label>
          <label className="text-sm font-semibold">
            To date
            <input
              type="date"
              value={toDate}
              min={fromDate || undefined}
              onChange={(event) => setToDate(event.target.value)}
              className="mt-1 w-full rounded-xl border border-parchment-dark bg-parchment px-3 py-2"
            />
          </label>
          <label className="text-sm font-semibold">
            Search
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Find text…"
              className="mt-1 w-full rounded-xl border border-parchment-dark bg-parchment px-3 py-2"
            />
          </label>
          {(fromDate || toDate) && (
            <p className="sm:col-span-2 lg:col-span-3 text-xs text-muted">
              Date filter uses the verse liturgical day for daily quizzes, and
              overlapping ISO weeks for weekly trivia.
              <button
                type="button"
                className="ml-2 font-semibold text-navy underline"
                onClick={() => {
                  setFromDate("");
                  setToDate("");
                }}
              >
                Clear dates
              </button>
            </p>
          )}
        </section>
        ) : (
          <p className="mt-5 rounded-2xl bg-cream p-5 text-sm text-muted">
            Use the admin navigation to open a section you have permission to
            access.
          </p>
        )}

        {canReviewQuestions ? <p className="mt-3 text-sm text-muted">
          {listStatus === "loading"
            ? "Loading questions…"
            : `${questions.length} question${questions.length === 1 ? "" : "s"}`}
        </p> : null}
        {error ? <p className="mt-2 text-sm text-incorrect">{error}</p> : null}

        {canReviewQuestions ? <ul className="mt-4 space-y-4">
          {questions.map((question) => (
            <li
              key={`${question.kind}-${question.id}`}
              className="rounded-2xl bg-cream p-4"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide">
                <span className="rounded-full bg-navy px-2 py-0.5 text-gold-soft">
                  {question.kind}
                </span>
                <span className="rounded-full bg-parchment-dark px-2 py-0.5 text-navy">
                  {question.language}
                </span>
                <StatusBadge status={question.status} />
              </div>
              <p className="mt-3 font-semibold text-navy">{question.question}</p>
              {question.verseReference || question.weekStartDate ? (
                <p className="mt-1 text-xs text-muted">
                  {question.verseReference
                    ? `Verse: ${question.verseReference}${question.verseDate ? ` · ${question.verseDate}` : ""}`
                    : `Week: ${question.weekStartDate}`}
                </p>
              ) : null}
              <ul className="mt-3 space-y-1 text-sm">
                {question.options.map((option) => (
                  <li
                    key={option}
                    className={
                      option === question.correctAnswer
                        ? "font-semibold text-correct"
                        : "text-navy/80"
                    }
                  >
                    {option === question.correctAnswer ? "✓ " : "• "}
                    {option}
                  </li>
                ))}
              </ul>
              {question.explanation ? (
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {question.explanation}
                </p>
              ) : null}
              <div className="mt-4 flex flex-wrap gap-2">
                {canApproveQuestions ? (
                  <>
                    <ModerationButton
                      label="Approve / keep active"
                      disabled={busyId === question.id || question.status === "active"}
                      onClick={() => void setQuestionStatus(question, "active")}
                    />
                    <ModerationButton
                      label="Censor"
                      disabled={
                        busyId === question.id || question.status === "censored"
                      }
                      onClick={() => void setQuestionStatus(question, "censored")}
                    />
                    <ModerationButton
                      label="Eliminate"
                      danger
                      disabled={
                        busyId === question.id || question.status === "eliminated"
                      }
                      onClick={() => void setQuestionStatus(question, "eliminated")}
                    />
                  </>
                ) : null}
                {canDeleteQuestions ? (
                  <ModerationButton
                    label="Delete"
                    danger
                    disabled={busyId === question.id}
                    onClick={() => void deleteQuestion(question)}
                  />
                ) : null}
              </div>
            </li>
          ))}
        </ul> : null}

        {canReviewQuestions && listStatus !== "loading" && questions.length === 0 ? (
          <p className="mt-6 rounded-2xl bg-cream p-6 text-center text-muted">
            {kind === "trivia"
              ? "No weekly trivia questions match these filters. Weekly trivia is created when someone plays the weekly challenge."
              : fromDate || toDate
                ? "No questions match this date range (and other filters). Try a day that has a verse of the day, or clear the dates."
                : "No questions match these filters. Open the home page or a quiz first to generate questions, then refresh."}
          </p>
        ) : null}
      </main>
    </div>
  );
}

function StatusBadge({ status }: { status: AdminQuestion["status"] }) {
  const styles =
    status === "active"
      ? "bg-correct-bg text-correct"
      : status === "censored"
        ? "bg-gold-soft/50 text-navy-deep"
        : "bg-incorrect-bg text-incorrect";
  return (
    <span className={`rounded-full px-2 py-0.5 ${styles}`}>{status}</span>
  );
}

function ModerationButton({
  label,
  onClick,
  disabled,
  danger,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm font-semibold disabled:opacity-40 ${
        danger
          ? "bg-incorrect-bg text-incorrect"
          : "bg-navy text-gold-soft"
      }`}
    >
      {label}
    </button>
  );
}
