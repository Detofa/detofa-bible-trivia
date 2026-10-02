export interface LocalizedText {
  en: string;
  fr: string;
  sw: string;
}

export type LiturgicalRank =
  | 'solemnity'
  | 'feast'
  | 'memorial'
  | 'sunday'
  | 'weekday';

export interface LiturgicalDay {
  date: string;
  rank: LiturgicalRank;
  title: LocalizedText;
  season: LocalizedText;
  readingTheme: LocalizedText;
  gospelReference: string;
  sundayCycle: 'A' | 'B' | 'C';
}
