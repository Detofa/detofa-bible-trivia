import type { Language } from "./types";
import { defaultVersionFor } from "./types";

const LANGUAGE_KEY = "detofa.language";
const VERSION_KEY = "detofa.version";

export function loadLanguage(): Language {
  if (typeof window === "undefined") return "en";
  const stored = window.localStorage.getItem(LANGUAGE_KEY);
  if (stored === "en" || stored === "fr" || stored === "sw") return stored;
  const browser = navigator.language.slice(0, 2);
  if (browser === "fr" || browser === "sw") return browser;
  return "en";
}

export function loadVersion(language: Language): string {
  if (typeof window === "undefined") return defaultVersionFor(language);
  return (
    window.localStorage.getItem(VERSION_KEY) ?? defaultVersionFor(language)
  );
}

export function saveLanguage(language: Language): void {
  window.localStorage.setItem(LANGUAGE_KEY, language);
}

export function saveVersion(version: string): void {
  window.localStorage.setItem(VERSION_KEY, version);
}
