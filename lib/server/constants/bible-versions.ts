import { Language } from "../language";

export interface BibleVersionSeed {
  code: string;
  name: string;
  language: Language;
}

export const BIBLE_VERSIONS: BibleVersionSeed[] = [
  { code: "KJV", name: "King James Version", language: Language.EN },
  {
    code: "NABRE",
    name: "New American Bible (Revised Edition)",
    language: Language.EN,
  },
  { code: "LouisSegond", name: "Louis Segond", language: Language.FR },
  { code: "Aelf", name: "AELF — Traduction liturgique", language: Language.FR },
  {
    code: "SwahiliUV",
    name: "Biblia Takatifu (Union Version)",
    language: Language.SW,
  },
];
