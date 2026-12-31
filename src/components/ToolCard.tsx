"use client";

import Link from "next/link";
import type { Tool } from "@/types";
import { useLanguage } from "@/contexts/LanguageContext";

interface ToolCardProps {
  tool: Tool;
}

export default function ToolCard({ tool }: ToolCardProps) {
  const { t } = useLanguage();
  const categoryLabel = t.tools.categories[tool.category];

  return (
    <Link
      href={tool.href}
      className="group flex flex-col h-full bg-white dark:bg-gray-900 rounded-xl border border-slate-200 dark:border-gray-800 p-5 hover:border-cyan-700 dark:hover:border-cyan-400 transition-colors"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-gray-800 text-cyan-700 dark:text-cyan-400 flex items-center justify-center shrink-0">
          <tool.icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
        </div>
        <span className="text-xs font-medium text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-gray-700 px-2 py-0.5 rounded-md">
          {categoryLabel}
        </span>
      </div>

      <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-base leading-snug mb-1.5">
        {tool.title}
      </h3>
      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1 mb-4">
        {tool.description}
      </p>

      <span className="text-sm font-semibold text-cyan-700 dark:text-cyan-400 group-hover:underline">
        {t.tools.openTool}
      </span>
    </Link>
  );
}
