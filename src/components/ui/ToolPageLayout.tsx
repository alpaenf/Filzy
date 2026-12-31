"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Translations } from "@/lib/i18n";

export type ToolId = keyof Translations["tools"]["items"];

interface ToolPageLayoutProps {
  toolId?: ToolId;
  title: string;
  description: string;
  icon: React.ReactNode;
  gradient?: string;
  children: React.ReactNode;
}

export default function ToolPageLayout({
  toolId,
  title,
  description,
  icon,
  children,
}: ToolPageLayoutProps) {
  const { t } = useLanguage();
  const localized = toolId ? t.tools.items[toolId] : null;
  const displayTitle = localized ? localized.title : title;
  const displayDescription = localized ? localized.description : description;

  return (
    <div className="bg-slate-50 dark:bg-gray-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <Link
          href="/#tools"
          className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-cyan-700 dark:hover:text-cyan-400 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          {t.common.back}
        </Link>

        <header className="flex items-start gap-4 mb-8 pb-6 border-b border-slate-200 dark:border-gray-800">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-cyan-700 text-white dark:bg-cyan-400 dark:text-cyan-950">
            {icon}
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-50 mb-1.5">
              {displayTitle}
            </h1>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              {displayDescription}
            </p>
          </div>
        </header>

        {children}
      </div>
    </div>
  );
}
