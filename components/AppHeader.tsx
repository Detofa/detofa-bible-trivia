"use client";

import Link from "next/link";
import Image from "next/image";
import { useSettings } from "@/lib/settings-context";
import type { Language } from "@/lib/types";

export function AppHeader({ title }: { title?: string }) {
  const { language, version, versionsForLanguage, copy, setLanguage, setVersion } =
    useSettings();

  return (
    <header className="bg-navy text-gold-soft">
      <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3">
        <Link
          href="/"
          aria-label={title ?? copy.appTitle}
          className="flex min-w-0 flex-1 items-center gap-3"
        >
          <picture className="flex shrink-0 items-center">
            <source media="(min-width: 640px)" srcSet="/detofa-logo-long.png" />
            <Image
              src="/detofa-logo.png"
              alt={title ? "" : "Detofa Bible Trivia"}
              width={1820}
              height={512}
              priority
              className="h-8 w-auto max-w-[120px] object-contain sm:max-w-[210px]"
            />
          </picture>
          {title ? (
            <span className="hidden truncate text-lg font-semibold tracking-tight md:block">
              {title}
            </span>
          ) : null}
        </Link>
        <select
          aria-label={copy.language}
          value={language}
          onChange={(event) => setLanguage(event.target.value as Language)}
          className="rounded-full bg-navy-deep px-3 py-1 text-sm text-gold-soft outline-none"
        >
          <option value="en">{copy.english}</option>
          <option value="fr">{copy.french}</option>
          <option value="sw">{copy.swahili}</option>
        </select>
        <select
          aria-label={copy.bibleVersion}
          value={
            versionsForLanguage.some((item) => item.code === version)
              ? version
              : versionsForLanguage[0]?.code
          }
          onChange={(event) => setVersion(event.target.value)}
          className="hidden rounded-full bg-navy-deep px-3 py-1 text-sm text-gold-soft outline-none sm:block"
        >
          {versionsForLanguage.map((item) => (
            <option key={item.code} value={item.code}>
              {item.code}
            </option>
          ))}
        </select>
        <Link
          href="/settings"
          className="rounded-full px-2 py-1 text-sm hover:bg-navy-deep"
        >
          {copy.settings}
        </Link>
      </div>
    </header>
  );
}
