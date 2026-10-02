/** Quiz difficulty by age: under 10 vs 10 and older. */
export type AgeBand = "under10" | "over10";

export const AGE_BANDS: AgeBand[] = ["under10", "over10"];

export function isAgeBand(value: unknown): value is AgeBand {
  return value === "under10" || value === "over10";
}

/** Accept current and legacy query values (under15/over15). */
export function parseAgeBand(
  value: string | null | undefined,
  fallback: AgeBand = "over10",
): AgeBand {
  if (value === "under10" || value === "under15") return "under10";
  if (value === "over10" || value === "over15") return "over10";
  return fallback;
}
