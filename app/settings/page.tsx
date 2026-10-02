"use client";

import Link from "next/link";
import { AppHeader } from "@/components/AppHeader";
import { useSettings } from "@/lib/settings-context";
import type { Language } from "@/lib/types";

export default function SettingsPage() {
  const {
    language,
    version,
    versionsForLanguage,
    copy,
    setLanguage,
    setVersion,
  } = useSettings();

  return (
    <div className="min-h-screen">
      <AppHeader title={copy.settings} />
      <main className="mx-auto max-w-xl px-4 py-6">
        <Link href="/" className="text-sm font-semibold text-navy">
          ← {copy.backHome}
        </Link>
        <section className="mt-4 rounded-2xl bg-cream p-5">
          <h2 className="font-bold">{copy.language}</h2>
          <div className="mt-3 space-y-2">
            {(
              [
                ["en", copy.english],
                ["fr", copy.french],
                ["sw", copy.swahili],
              ] as const
            ).map(([code, label]) => (
              <label key={code} className="flex items-center gap-3">
                <input
                  type="radio"
                  name="language"
                  checked={language === code}
                  onChange={() => setLanguage(code as Language)}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </section>
        <section className="mt-4 rounded-2xl bg-cream p-5">
          <h2 className="font-bold">{copy.bibleVersion}</h2>
          <div className="mt-3 space-y-2">
            {versionsForLanguage.map((item) => (
              <label key={item.code} className="flex items-center gap-3">
                <input
                  type="radio"
                  name="version"
                  checked={version === item.code}
                  onChange={() => setVersion(item.code)}
                />
                <span>
                  {item.name}{" "}
                  <span className="text-sm text-muted">({item.code})</span>
                </span>
              </label>
            ))}
          </div>
        </section>
        <section className="mt-4 rounded-2xl bg-cream p-5 space-y-3">
          <Link
            href="/admin"
            className="block font-semibold text-navy hover:underline"
          >
            Admin panel
          </Link>
          <Link
            href="/login"
            className="block font-semibold text-navy hover:underline"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="block font-semibold text-navy hover:underline"
          >
            Create account
          </Link>
          <Link
            href="/privacy"
            className="block font-semibold text-navy hover:underline"
          >
            {copy.privacyPolicy}
          </Link>
        </section>
      </main>
    </div>
  );
}
