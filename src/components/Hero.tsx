"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="border-b border-slate-200 dark:border-gray-800 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.1] mb-5">
            {t.hero.headline1}{" "}
            <span className="text-cyan-700 dark:text-cyan-400">{t.hero.headline2}</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed mb-8 max-w-2xl">
            {t.hero.sub}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <Link
              href="#tools"
              className="min-h-[48px] inline-flex items-center justify-center px-6 rounded-lg font-semibold bg-cyan-700 text-white hover:bg-cyan-800 dark:bg-cyan-400 dark:text-cyan-950 dark:hover:bg-cyan-300 transition-colors"
            >
              {t.hero.exploreBtn}
            </Link>
            <Link
              href="/tools/remove-bg"
              className="min-h-[48px] inline-flex items-center justify-center px-6 rounded-lg font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-gray-900 border border-slate-300 dark:border-gray-700 hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors"
            >
              {t.hero.secondaryBtn}
            </Link>
          </div>
        </div>

        <dl className="mt-12 pt-8 border-t border-slate-200 dark:border-gray-800 grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.hero.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-1">
                {fact.label}
              </dt>
              <dd className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {fact.desc}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
