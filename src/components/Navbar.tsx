"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Sun, Moon, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";

const emptySubscribe = () => () => {};

export default function Navbar() {
  const { setTheme, resolvedTheme } = useTheme();
  const { locale, setLocale, t } = useLanguage();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isDark = resolvedTheme === "dark";

  const navLinks = [
    { label: t.nav.tools, href: "/#tools" },
    { label: t.nav.howItWorks, href: "/#how-it-runs" },
    { label: t.nav.about, href: "/#about" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-gray-800 bg-white dark:bg-gray-900">
      <nav
        aria-label="Primary"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"
      >
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50 min-h-[44px] inline-flex items-center"
        >
          Fil<span className="text-cyan-700 dark:text-cyan-400">zy</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="min-h-[44px] inline-flex items-center px-4 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors rounded-lg"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {mounted && (
            <button
              type="button"
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors"
              aria-label={t.nav.toggleTheme}
            >
              {isDark ? (
                <Sun className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Moon className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          )}

          <div
            role="group"
            aria-label={t.nav.switchLang}
            className="flex items-center rounded-lg border border-slate-300 dark:border-gray-700 p-0.5"
          >
            {(["id", "en"] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                aria-pressed={locale === lang}
                onClick={() => setLocale(lang)}
                className={cn(
                  "min-w-[40px] min-h-[36px] px-2.5 text-xs font-semibold uppercase rounded-md transition-colors",
                  locale === lang
                    ? "bg-cyan-700 text-white dark:bg-cyan-400 dark:text-cyan-950"
                    : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-gray-800"
                )}
              >
                {lang}
              </button>
            ))}
          </div>

          <Link
            href="/#tools"
            className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg text-sm font-semibold bg-cyan-700 text-white hover:bg-cyan-800 dark:bg-cyan-400 dark:text-cyan-950 dark:hover:bg-cyan-300 transition-colors"
          >
            {t.nav.browseTools}
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.menu}
            className="md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="md:hidden border-t border-slate-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-4 py-3"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] flex items-center px-3 rounded-lg text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-gray-800 transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#tools"
              onClick={() => setMobileOpen(false)}
              className="mt-2 min-h-[44px] flex items-center justify-center rounded-lg text-sm font-semibold bg-cyan-700 text-white hover:bg-cyan-800 dark:bg-cyan-400 dark:text-cyan-950 dark:hover:bg-cyan-300 transition-colors"
            >
              {t.nav.browseTools}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
