"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function AboutSection() {
  const { t, locale } = useLanguage();

  return (
    <section id="about" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50 leading-tight mb-5">
            {t.about.heading1}{" "}
            <span className="text-cyan-700 dark:text-cyan-400">{t.about.heading2}</span>
          </h2>
          <div className="space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
            <p>
              {t.about.p3built}{" "}
              <code className="text-cyan-800 dark:text-cyan-300 text-sm bg-slate-200/70 dark:bg-gray-800 px-1.5 py-0.5 rounded">
                browser-image-compression
              </code>
              ,{" "}
              <code className="text-cyan-800 dark:text-cyan-300 text-sm bg-slate-200/70 dark:bg-gray-800 px-1.5 py-0.5 rounded">
                pdf-lib
              </code>
              , {locale === "id" ? "dan" : "and"}{" "}
              <code className="text-cyan-800 dark:text-cyan-300 text-sm bg-slate-200/70 dark:bg-gray-800 px-1.5 py-0.5 rounded">
                @imgly/background-removal
              </code>
              .
            </p>
          </div>
        </div>

        <dl className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-4">
          {t.about.facts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6"
            >
              <dd className="text-4xl font-bold tabular-nums text-cyan-700 dark:text-cyan-400 mb-1">
                {fact.value}
              </dd>
              <dt className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {fact.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
