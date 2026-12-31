"use client";

import { useState } from "react";
import {
  Minimize2,
  ArrowLeftRight,
  Scissors,
  Archive,
  PenLine,
  BarChart3,
  Images,
  FileImage,
  FilePlus2,
  Clapperboard,
  Repeat2,
  Music,
  FileText,
  FileOutput,
  Layers,
  QrCode,
  Stamp,
  ShieldCheck,
  Eraser,
  Search,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import ToolCard from "./ToolCard";
import type { Tool } from "@/types";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

const toolIcons: Record<string, LucideIcon> = {
  "image-compress": Minimize2,
  "image-convert": ArrowLeftRight,
  "remove-bg": Eraser,
  "image-to-pdf": Images,
  "pdf-to-image": FileImage,
  "pdf-merge": FilePlus2,
  "pdf-split": Scissors,
  "pdf-compress": Archive,
  "bulk-rename": PenLine,
  "file-info": BarChart3,
  "video-to-gif": Clapperboard,
  "gif-to-video": Repeat2,
  "video-to-mp3": Music,
  "pdf-to-word": FileText,
  "word-to-pdf": FileOutput,
  "ppt-to-pdf": Layers,
  "ppt-compress": Minimize2,
  "qr-code": QrCode,
  "image-watermark": Stamp,
  "file-hash": ShieldCheck,
};

const toolMeta: { id: string; href: string; category: Tool["category"] }[] = [
  { id: "image-compress", href: "/tools/image-compress", category: "image" },
  { id: "image-convert", href: "/tools/image-convert", category: "image" },
  { id: "remove-bg", href: "/tools/remove-bg", category: "ai" },
  { id: "image-to-pdf", href: "/tools/image-to-pdf", category: "image" },
  { id: "image-watermark", href: "/tools/image-watermark", category: "image" },
  { id: "pdf-to-image", href: "/tools/pdf-to-image", category: "pdf" },
  { id: "pdf-merge", href: "/tools/pdf-merge", category: "pdf" },
  { id: "pdf-split", href: "/tools/pdf-split", category: "pdf" },
  { id: "pdf-compress", href: "/tools/pdf-compress", category: "pdf" },
  { id: "pdf-to-word", href: "/tools/pdf-to-word", category: "pdf" },
  { id: "word-to-pdf", href: "/tools/word-to-pdf", category: "pdf" },
  { id: "ppt-to-pdf", href: "/tools/ppt-to-pdf", category: "pdf" },
  { id: "ppt-compress", href: "/tools/ppt-compress", category: "file" },
  { id: "video-to-gif", href: "/tools/video-to-gif", category: "video" },
  { id: "gif-to-video", href: "/tools/gif-to-video", category: "video" },
  { id: "video-to-mp3", href: "/tools/video-to-mp3", category: "video" },
  { id: "bulk-rename", href: "/tools/bulk-rename", category: "file" },
  { id: "file-info", href: "/tools/file-info", category: "file" },
  { id: "qr-code", href: "/tools/qr-code", category: "file" },
  { id: "file-hash", href: "/tools/file-hash", category: "file" },
];

type CategoryFilter = "all" | Tool["category"];
const CATEGORY_ORDER: CategoryFilter[] = ["all", "image", "pdf", "video", "file", "ai"];

export default function ToolGrid() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [query, setQuery] = useState("");

  const tools: Tool[] = toolMeta.map((meta) => ({
    id: meta.id,
    href: meta.href,
    category: meta.category,
    gradient: "",
    icon: toolIcons[meta.id],
    title: t.tools.items[meta.id as keyof typeof t.tools.items].title,
    description: t.tools.items[meta.id as keyof typeof t.tools.items].description,
  }));

  const normalized = query.trim().toLowerCase();
  const filteredTools = tools.filter((tool) => {
    const matchCategory = activeCategory === "all" || tool.category === activeCategory;
    if (!matchCategory) return false;
    if (!normalized) return true;
    return (
      tool.title.toLowerCase().includes(normalized) ||
      tool.description.toLowerCase().includes(normalized) ||
      tool.id.replaceAll("-", " ").includes(normalized)
    );
  });

  return (
    <section id="tools" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-50 mb-3">
              {t.tools.heading1}{" "}
              <span className="text-cyan-700 dark:text-cyan-400">{t.tools.heading2}</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed">
              {t.tools.sub}
            </p>
          </div>

          <div className="w-full lg:w-80">
            <label htmlFor="tool-search" className="sr-only">
              {t.tools.searchLabel}
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-500 dark:text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="tool-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.tools.searchPlaceholder}
                className="w-full min-h-[44px] pl-10 pr-10 rounded-lg border border-slate-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-base sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-400"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={t.tools.clearSearch}
                  className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-md text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div
          role="tablist"
          aria-label={t.tools.sectionLabel}
          className="flex flex-wrap gap-2 mb-8 pb-4 border-b border-slate-200 dark:border-gray-800"
        >
          {CATEGORY_ORDER.map((category) => {
            const label =
              category === "all" ? t.tools.allCategories : t.tools.categories[category];
            const count =
              category === "all"
                ? tools.length
                : tools.filter((tool) => tool.category === category).length;
            const isSelected = activeCategory === category;

            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "min-h-[40px] px-4 rounded-lg text-sm font-medium border transition-colors",
                  isSelected
                    ? "bg-cyan-700 border-cyan-700 text-white dark:bg-cyan-400 dark:border-cyan-400 dark:text-cyan-950"
                    : "bg-white dark:bg-gray-900 border-slate-300 dark:border-gray-700 text-slate-700 dark:text-slate-300 hover:border-cyan-700 dark:hover:border-cyan-400"
                )}
              >
                {label} <span className="opacity-80 tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>

        {filteredTools.length === 0 ? (
          <div className="rounded-xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-6 py-12 text-center">
            <p className="font-semibold text-slate-900 dark:text-slate-100 mb-1">
              {t.tools.emptyTitle}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-5">
              {t.tools.emptyDesc}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setQuery("");
              }}
              className="min-h-[44px] px-5 rounded-lg text-sm font-semibold bg-cyan-700 text-white hover:bg-cyan-800 dark:bg-cyan-400 dark:text-cyan-950 dark:hover:bg-cyan-300 transition-colors"
            >
              {t.tools.allCategories}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
