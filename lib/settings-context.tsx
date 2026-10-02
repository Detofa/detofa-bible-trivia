"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { fetchBibleVersions } from "./api";
import { t } from "./i18n";
import {
  loadLanguage,
  loadVersion,
  saveLanguage,
  saveVersion,
} from "./preferences";
import {
  DEFAULT_VERSIONS,
  defaultVersionFor,
  type BibleVersion,
  type Language,
} from "./types";

interface SettingsContextValue {
  language: Language;
  version: string;
  versions: BibleVersion[];
  ready: boolean;
  copy: ReturnType<typeof t>;
  setLanguage: (language: Language) => void;
  setVersion: (version: string) => void;
  versionsForLanguage: BibleVersion[];
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");
  const [version, setVersionState] = useState("KJV");
  const [versions, setVersions] = useState<BibleVersion[]>(DEFAULT_VERSIONS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const nextLanguage = loadLanguage();
    setLanguageState(nextLanguage);
    setVersionState(loadVersion(nextLanguage));
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    fetchBibleVersions(language)
      .then((items) => {
        if (items.length) setVersions(items);
      })
      .catch(() => {
        setVersions(DEFAULT_VERSIONS);
      });
  }, [language, ready]);

  const versionsForLanguage = useMemo(() => {
    const filtered = versions.filter((item) => item.languageCode === language);
    return filtered.length ? filtered : versions;
  }, [language, versions]);

  const value = useMemo<SettingsContextValue>(
    () => ({
      language,
      version,
      versions,
      ready,
      copy: t(language),
      versionsForLanguage,
      setLanguage: (next) => {
        setLanguageState(next);
        saveLanguage(next);
        const fallback = defaultVersionFor(next);
        const stillValid = versions.some(
          (item) => item.code === version && item.languageCode === next,
        );
        if (!stillValid) {
          setVersionState(fallback);
          saveVersion(fallback);
        }
      },
      setVersion: (next) => {
        setVersionState(next);
        saveVersion(next);
      },
    }),
    [language, ready, version, versions, versionsForLanguage],
  );

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings(): SettingsContextValue {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used inside SettingsProvider");
  }
  return context;
}
