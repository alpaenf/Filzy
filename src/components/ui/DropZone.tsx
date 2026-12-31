"use client";

import { useCallback, useState } from "react";
import { Upload, FileUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";

interface DropZoneProps {
  onFiles: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  label?: string;
  sublabel?: string;
  className?: string;
  disabled?: boolean;
}

export default function DropZone({
  onFiles,
  accept = "*/*",
  multiple = false,
  label,
  sublabel,
  className,
  disabled = false,
}: DropZoneProps) {
  const { t } = useLanguage();
  const [isDragging, setIsDragging] = useState(false);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) setIsDragging(true);
  }, [disabled]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
      if (disabled) return;
      const droppedFiles = Array.from(e.dataTransfer.files);
      if (droppedFiles.length > 0) onFiles(droppedFiles);
    },
    [onFiles, disabled]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const selectedFiles = Array.from(e.target.files ?? []);
      if (selectedFiles.length > 0) onFiles(selectedFiles);
      e.target.value = "";
    },
    [onFiles]
  );

  return (
    <label
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className={cn(
        "relative flex flex-col items-center justify-center gap-3 p-8 sm:p-10 rounded-xl border-2 border-dashed transition-colors duration-150 select-none focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-cyan-700 dark:focus-within:outline-cyan-400",
        isDragging
          ? "border-cyan-700 bg-cyan-50 dark:border-cyan-400 dark:bg-cyan-950/30"
          : "border-slate-300 dark:border-gray-600 bg-white dark:bg-gray-900 hover:border-cyan-700 dark:hover:border-cyan-400",
        disabled && "opacity-50",
        className
      )}
    >
      <input
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleChange}
        disabled={disabled}
        className="sr-only"
      />

      <div
        className={cn(
          "w-12 h-12 rounded-lg flex items-center justify-center",
          isDragging
            ? "bg-cyan-100 text-cyan-800 dark:bg-cyan-900/60 dark:text-cyan-200"
            : "bg-slate-100 text-slate-600 dark:bg-gray-800 dark:text-slate-300"
        )}
      >
        {isDragging ? (
          <FileUp className="w-6 h-6" aria-hidden="true" />
        ) : (
          <Upload className="w-6 h-6" aria-hidden="true" />
        )}
      </div>

      <div className="text-center">
        <p className={cn("font-semibold text-base", isDragging ? "text-cyan-800 dark:text-cyan-300" : "text-slate-800 dark:text-slate-100")}>
          {isDragging ? t.dropzone.dragActive : (label ?? t.dropzone.dragActive)}
        </p>
        {!isDragging && (
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">{sublabel ?? t.dropzone.or}</p>
        )}
      </div>
    </label>
  );
}
