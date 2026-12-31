"use client";

import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  label?: string;
  className?: string;
  variant?: "default" | "success" | "ai";
}

const variants = {
  default: "bg-cyan-700 dark:bg-cyan-400",
  success: "bg-emerald-700 dark:bg-emerald-400",
  ai: "bg-cyan-700 dark:bg-cyan-400",
};

export default function ProgressBar({ value, label, className, variant = "default" }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));

  return (
    <div className={cn("w-full", className)}>
      {label && (
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</span>
          <span className="text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-50">{clamped}%</span>
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? "Progress"}
        className="h-2.5 w-full bg-slate-200 dark:bg-gray-700 rounded-full overflow-hidden"
      >
        <div
          className={cn("h-full rounded-full transition-[width] duration-200 ease-out", variants[variant])}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
