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

  if (kind !== "daily" && kind !== "weekly") {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <AppHeader
        title={kind === "daily" ? copy.dailyTriviaTitle : copy.weeklyTriviaTitle}
      />
      <QuizView kind={kind} />
    </div>
  );
}
