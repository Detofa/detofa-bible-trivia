"use client";

import Link from "next/link";
import { AppHeader } from "@/components/AppHeader";
import { getPrivacyContent } from "@/lib/privacy-content";
import { useSettings } from "@/lib/settings-context";

export default function PrivacyPage() {
  const { language, copy } = useSettings();
  const privacy = getPrivacyContent(language);

  return (
    <div className="min-h-screen">
      <AppHeader title={privacy.title} />
      <main className="mx-auto max-w-xl px-4 py-6">
        <Link href="/settings" className="text-sm font-semibold text-navy">
          ← {copy.settings}
        </Link>

        <article className="mt-4 rounded-2xl bg-cream p-5 sm:p-6">
          <h1 className="text-2xl font-bold text-navy">{privacy.title}</h1>
          <p className="mt-2 text-sm text-muted">
            {privacy.lastUpdatedLabel}: {privacy.lastUpdated}
          </p>
          <p className="mt-4 leading-relaxed text-navy/90">{privacy.intro}</p>

          <div className="mt-8 space-y-8">
            {privacy.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-lg font-bold text-navy">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={`${section.heading}-p-${index}`}
                    className="mt-3 leading-relaxed text-navy/90"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets?.length ? (
                  <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-navy/90">
                    {section.bullets.map((item, index) => (
                      <li key={`${section.heading}-b-${index}`}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
        </article>

        <p className="mt-6 pb-8 text-center text-sm text-muted">
          <Link href="/" className="font-semibold text-navy hover:underline">
            {copy.backHome}
          </Link>
        </p>
      </main>
    </div>
  );
}
