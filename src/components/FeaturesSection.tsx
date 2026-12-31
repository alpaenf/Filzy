"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function FeaturesSection() {
  const { t } = useLanguage();

  return (
    <section
      id="how-it-runs"
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 border-y border-slate-200 dark:border-gray-800"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50 leading-tight mb-4">
            {t.features.heading1}{" "}
            <span className="text-cyan-700 dark:text-cyan-400">{t.features.heading2}</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            {t.features.sub}
          </p>
        </div>

        <ol className="lg:col-span-8 divide-y divide-slate-200 dark:divide-gray-800 border-t border-b border-slate-200 dark:border-gray-800">
          {t.features.items.map((feature, index) => (
            <li key={feature.title} className="py-6 flex gap-4 sm:gap-6">
              <span className="text-sm font-semibold tabular-nums text-cyan-700 dark:text-cyan-400 pt-0.5 shrink-0">
                0{index + 1}
              </span>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
