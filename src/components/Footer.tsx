"use client";

import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-slate-200 dark:border-gray-800 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <Link
              href="/"
              className="text-lg font-bold text-slate-900 dark:text-slate-50 inline-flex items-center min-h-[44px]"
            >
              Fil<span className="text-cyan-700 dark:text-cyan-400">zy</span>
            </Link>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {t.footer.privacy}{" "}
              <span className="font-medium text-slate-800 dark:text-slate-200">
                {t.footer.privacyHighlight}
              </span>
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              href="/#tools"
              className="min-h-[44px] inline-flex items-center text-sm text-slate-700 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors"
            >
              {t.footer.backToTools}
            </Link>
            <Link
              href="/#how-it-runs"
              className="min-h-[44px] inline-flex items-center text-sm text-slate-700 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors"
            >
              {t.footer.howItWorks}
            </Link>
            <Link
              href="/#about"
              className="min-h-[44px] inline-flex items-center text-sm text-slate-700 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors"
            >
              {t.footer.about}
            </Link>
          </nav>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-gray-800">
          <p className="text-xs text-slate-600 dark:text-slate-400">
            © {new Date().getFullYear()} Filzy. {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
