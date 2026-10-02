/** Public quiz visibility for generated questions. */
export type QuestionModerationStatus = "active" | "censored" | "eliminated";

export const QUESTION_STATUSES: QuestionModerationStatus[] = [
  "active",
  "censored",
  "eliminated",
];

export function isPublicQuestionStatus(
  status: string | null | undefined,
): boolean {
  return !status || status === "active";
}

export function isQuestionModerationStatus(
  value: unknown,
): value is QuestionModerationStatus {
  return (
    typeof value === "string" &&
    QUESTION_STATUSES.includes(value as QuestionModerationStatus)
  );
}
