"use client";

import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  label?: string;
  detail?: string;
  indeterminate?: boolean;
  className?: string;
  variant?: "default" | "success" | "ai";
}

const fillVariants = {
  default: "bg-cyan-700 dark:bg-cyan-400",
  success: "bg-emerald-700 dark:bg-emerald-400",
  ai: "bg-cyan-700 dark:bg-cyan-400",
};

export default function ProgressBar({
  value,
  label,
  detail,
  indeterminate = false,
  className,
  variant = "default",
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const isActive = indeterminate || (clamped > 0 && clamped < 100);

  return (
    <div className={cn("w-full", className)}>
      {(label || detail || !indeterminate) && (
        <div className="flex items-center justify-between gap-3 mb-2">
          <div className="flex items-center gap-2 min-w-0">
            {isActive && (
              <svg
                className="w-3.5 h-3.5 shrink-0 text-cyan-700 dark:text-cyan-400 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="3"
                />
                <path
                  d="M22 12a10 10 0 0 0-10-10"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            )}
            <div className="min-w-0">
              {label && (
                <p className="text-sm font-medium text-slate-800 dark:text-slate-100 truncate">
                  {label}
                </p>
              )}
              {detail && (
                <p className="text-xs text-slate-600 dark:text-slate-400 truncate">
                  {detail}
                </p>
              )}
            </div>
          </div>

          {!indeterminate && (
            <span className="text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-50 shrink-0">
              {clamped}%
            </span>
          )}
        </div>
      )}

      <div
        role="progressbar"
        aria-valuenow={indeterminate ? undefined : clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? "Progress"}
        className="relative h-2.5 w-full rounded-full bg-slate-200 dark:bg-gray-800 ring-1 ring-inset ring-slate-300/60 dark:ring-gray-700/80 overflow-hidden"
      >
        {indeterminate ? (
          <div
            className={cn(
              "h-full rounded-full progress-indeterminate",
              fillVariants[variant]
            )}
          />
        ) : (
          <div
            className={cn(
              "relative h-full rounded-full overflow-hidden transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
              isActive && "progress-sheen",
              fillVariants[variant]
            )}
            style={{ width: `${clamped}%` }}
          />
        )}
      </div>
    </div>
  );
}
