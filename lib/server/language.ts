export enum Language {
  EN = "en",
  FR = "fr",
  SW = "sw",
}

export const SUPPORTED_LANGUAGES = Object.values(Language);

export const DEFAULT_LANGUAGE = Language.EN;

export const DEFAULT_VERSION_BY_LANGUAGE: Record<Language, string> = {
  [Language.EN]: "KJV",
  [Language.FR]: "LouisSegond",
  [Language.SW]: "SwahiliUV",
};
