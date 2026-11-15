"use client";

import { notFound } from "next/navigation";
import { use } from "react";
import { AppHeader } from "@/components/AppHeader";
import { QuizView } from "@/components/QuizView";
import { useSettings } from "@/lib/settings-context";

export default function QuizPage({
  params,
}: {
  params: Promise<{ kind: string }>;
}) {
  const { kind } = use(params);
  const { copy } = useSettings();

  if (kind !== "daily" && kind !== "weekly" && kind !== "bible") {
    notFound();
  }

  const title =
    kind === "daily"
      ? copy.dailyTriviaTitle
      : kind === "weekly"
        ? copy.weeklyTriviaTitle
        : copy.bibleTriviaTitle;

  return (
    <div className="min-h-screen">
      <AppHeader title={title} />
      <QuizView kind={kind} />
    </div>
  );
}
