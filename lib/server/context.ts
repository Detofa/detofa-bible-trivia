import {
  DEFAULT_LANGUAGE,
  DEFAULT_VERSION_BY_LANGUAGE,
  Language,
  SUPPORTED_LANGUAGES,
} from "./language";

export interface ClientContext {
  language: Language;
  versionCode: string;
}

export function normalizeLanguage(value?: string | null): Language | null {
  if (!value) {
    return null;
  }

  const short = value
    .split(",")[0]
    .split(";")[0]
    .trim()
    .split(/[-_]/)[0]
    .toLowerCase();
  return SUPPORTED_LANGUAGES.includes(short as Language)
    ? (short as Language)
    : null;
}

export function parseAcceptLanguage(
  header?: string | null,
): Language | null {
  if (!header) {
    return null;
  }

  const parts = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const qParam = params.find((p) => p.trim().startsWith("q="));
      const quality = qParam ? Number(qParam.split("=")[1]) : 1;
      return {
        tag: tag.trim(),
        quality: Number.isFinite(quality) ? quality : 0,
      };
    })
    .sort((a, b) => b.quality - a.quality);

  for (const part of parts) {
    const language = normalizeLanguage(part.tag);
    if (language) {
      return language;
    }
  }

  return null;
}

export function resolveLanguage(
  queryLang?: string | null,
  acceptLanguage?: string | null,
): Language {
  return (
    normalizeLanguage(queryLang) ??
    parseAcceptLanguage(acceptLanguage) ??
    DEFAULT_LANGUAGE
  );
}

export function resolveVersionCode(
  queryVersion?: string | null,
  headerVersion?: string | null,
  language: Language = DEFAULT_LANGUAGE,
): string {
  const fromQuery = queryVersion?.trim();
  if (fromQuery) {
    return fromQuery;
  }

  if (headerVersion?.trim()) {
    return headerVersion.trim();
  }

  return DEFAULT_VERSION_BY_LANGUAGE[language];
}

export function resolveClientContext(
  searchParams: URLSearchParams,
  headers: Headers,
): ClientContext {
  const language = resolveLanguage(
    searchParams.get("lang") ?? searchParams.get("language"),
    headers.get("accept-language"),
  );

  return {
    language,
    versionCode: resolveVersionCode(
      searchParams.get("version"),
      headers.get("x-bible-version"),
      language,
    ),
  };
}
