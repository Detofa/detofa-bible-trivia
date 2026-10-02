export type Language = "en" | "fr" | "sw";

export interface BibleVersion {
  code: string;
  name: string;
  languageCode: string;
}

export interface TriviaQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  correctAnswer?: string;
  explanation?: string;
}

export interface Verse {
  id: string;
  text: string;
  reference: string;
  verses?: Array<{ number: number; text: string }>;
  versionId?: string;
  versionCode?: string;
  versionName?: string;
  language?: string;
  bookmarked: boolean;
  date?: string;
  liturgicalTitle?: string;
  source?: string;
  questions: TriviaQuestion[];
}

export interface TriviaSession {
  questions: TriviaQuestion[];
  weekStartDate?: string;
  weekEndDate?: string;
  language?: string;
  totalQuestions: number;
  checkpointEvery: number;
}

export const DEFAULT_VERSIONS: BibleVersion[] = [
  { code: "KJV", name: "King James Version", languageCode: "en" },
  { code: "NABRE", name: "New American Bible (Revised)", languageCode: "en" },
  { code: "LouisSegond", name: "Louis Segond", languageCode: "fr" },
  { code: "Aelf", name: "AELF", languageCode: "fr" },
  { code: "SwahiliUV", name: "Biblia Takatifu (UV)", languageCode: "sw" },
];

export function defaultVersionFor(language: Language): string {
  if (language === "fr") return "LouisSegond";
  if (language === "sw") return "SwahiliUV";
  return "KJV";
}
