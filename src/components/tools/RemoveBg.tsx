"use client";

import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Eraser, X, Info } from "lucide-react";
import DropZone from "@/components/ui/DropZone";
import ProgressBar from "@/components/ui/ProgressBar";
import Button from "@/components/ui/Button";
import { formatFileSize, downloadBlob } from "@/lib/utils";

interface BgRemovalItem {
  original: File;
  originalUrl: string;
  resultBlob?: Blob;
  resultUrl?: string;
  status: "idle" | "loading-model" | "processing" | "done" | "error";
  progress: number;
  errorMsg?: string;
}

export default function RemoveBgTool() {
  const [items, setItems] = useState<BgRemovalItem[]>([]);
  const [modelLoaded, setModelLoaded] = useState(false);
  const modelLoadingRef = useRef(false);

  const handleFiles = useCallback((files: File[]) => {
    const imageFiles = files.filter((f) => f.type.startsWith("image/"));
    const newItems: BgRemovalItem[] = imageFiles.map((f) => ({
      original: f,
      originalUrl: URL.createObjectURL(f),
      status: "idle",
      progress: 0,
    }));
    setItems((prev) => [...prev, ...newItems]);
  }, []);

  const compressToWebP = (blob: Blob, quality = 0.88): Promise<Blob> =>
    new Promise((resolve, reject) => {
      const img = new Image();
      const tmpUrl = URL.createObjectURL(blob);
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext("2d")!;
        ctx.drawImage(img, 0, 0);
        URL.revokeObjectURL(tmpUrl);
        canvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error("Compression failed"))),
          "image/webp",
          quality
        );
      };
      img.onerror = reject;
      img.src = tmpUrl;
    });

  const processItem = useCallback(async (index: number) => {
    setItems((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, status: modelLoaded ? "processing" : "loading-model", progress: 0 } : item
      )
    );

    try {
      const { removeBackground } = await import("@imgly/background-removal");

      if (!modelLoaded && !modelLoadingRef.current) {
        modelLoadingRef.current = true;
      }

      setItems((prev) =>
        prev.map((item, i) => (i === index ? { ...item, status: "processing", progress: 10 } : item))
      );

      const file = items[index].original;

      const rawBlob = await removeBackground(file, {
        progress: (key: string, current: number, total: number) => {
          if (total > 0) {
            const pct = Math.round((current / total) * 80) + 10;
            setItems((prev) =>
              prev.map((item, i) => (i === index ? { ...item, progress: pct } : item))
            );
          }
        },
        output: { format: "image/png", quality: 1 },
      });

      // Compress PNG → WebP to avoid file size bloat
      setItems((prev) =>
        prev.map((item, i) => (i === index ? { ...item, progress: 92 } : item))
      );
      const resultBlob = await compressToWebP(rawBlob);

      setModelLoaded(true);
      modelLoadingRef.current = false;

      const resultUrl = URL.createObjectURL(resultBlob);
      setItems((prev) =>
        prev.map((item, i) =>
          i === index
            ? { ...item, resultBlob, resultUrl, status: "done", progress: 100 }
            : item
        )
      );
    } catch (err) {
      console.error(err);
      modelLoadingRef.current = false;
      setItems((prev) =>
        prev.map((item, i) =>
          i === index
            ? {
                ...item,
                status: "error",
                progress: 0,
                errorMsg: "Processing failed. Make sure you're using a modern browser.",
              }
            : item
        )
      );
    }
  }, [items, modelLoaded]);

  const remove = (index: number) => {
    setItems((prev) => {
      const item = prev[index];
      URL.revokeObjectURL(item.originalUrl);
      if (item.resultUrl) URL.revokeObjectURL(item.resultUrl);
      return prev.filter((_, i) => i !== index);
    });
  };

  const downloadItem = (item: BgRemovalItem) => {
    if (!item.resultBlob) return;
    downloadBlob(item.resultBlob, `${item.original.name.replace(/\.[^/.]+$/, "")}_no-bg.webp`);
  };

  const getStatusLabel = (item: BgRemovalItem) => {
    switch (item.status) {
      case "loading-model":
        return "Loading AI model (first time only)...";
      case "processing":
        return item.progress >= 90 ? "Compressing output..." : "Removing background...";
      default:
        return "";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 p-4 rounded-xl bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800">
        <Info className="w-5 h-5 text-cyan-700 dark:text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-sm">
          <p className="font-semibold text-slate-900 dark:text-slate-100 mb-0.5">
            Runs locally after model download
          </p>
          <p className="text-slate-600 dark:text-slate-400">
            Your images stay in this browser tab. On first use, the ONNX model (~50 MB) is fetched from CDN, which may take 30 to 60 seconds.
          </p>
        </div>
      </div>

      {/* DropZone */}
      <DropZone
        onFiles={handleFiles}
        accept="image/*"
        multiple
        label="Drop images here"
        sublabel="JPG, PNG, WEBP · Background will be removed automatically"
      />

      {/* Items */}
      <AnimatePresence>
        {items.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white dark:bg-gray-900 rounded-2xl border border-slate-200 dark:border-gray-700 p-4 shadow-sm"
          >
            {/* Header: thumbnails + remove btn */}
            <div className="flex items-start gap-3 mb-4">
              <div className="flex gap-2 flex-1 min-w-0">
                {/* Before */}
                <div className="relative shrink-0">
                  <img
                    src={item.originalUrl}
                    alt="original"
                    className="w-[72px] h-[72px] sm:w-24 sm:h-24 object-cover rounded-xl border border-slate-200 dark:border-gray-600"
                  />
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-[8px] bg-slate-700 text-white px-1.5 py-0.5 rounded-md font-medium whitespace-nowrap">
                    BEFORE
                  </span>
                </div>

                {/* After */}
                {item.resultUrl && (
                  <div className="relative shrink-0">
                    <div
                      className="w-[72px] h-[72px] sm:w-24 sm:h-24 rounded-xl border-2 border-violet-400 dark:border-violet-500 overflow-hidden"
                      style={{
                        backgroundImage:
                          "repeating-conic-gradient(#e5e7eb 0% 25%, white 0% 50%) 0 0 / 10px 10px",
                      }}
                    >
                      <img
                        src={item.resultUrl}
                        alt="result"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-[8px] bg-violet-500 text-white px-1.5 py-0.5 rounded-md font-medium whitespace-nowrap">
                      AFTER
                    </span>
                  </div>
                )}
              </div>

              {/* Remove btn */}
              {item.status !== "processing" && item.status !== "loading-model" && (
                <button
                  type="button"
                  aria-label={`Remove ${item.original.name}`}
                  onClick={() => remove(index)}
                  className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-slate-600 dark:text-slate-400 hover:text-red-700 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Info & actions */}
            <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate mb-1">
                  {item.original.name}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                  {formatFileSize(item.original.size)}{" "}
                  {item.resultBlob && (
                    <span className="text-violet-500 font-medium ml-1">
                      → {formatFileSize(item.resultBlob.size)} WebP
                    </span>
                  )}
                </p>

                {(item.status === "loading-model" || item.status === "processing") && (
                  <div className="space-y-2">
                    <ProgressBar
                      value={item.progress}
                      label={getStatusLabel(item)}
                      variant="ai"
                    />
                  </div>
                )}

                {item.status === "idle" && (
                  <Button
                    size="sm"
                    onClick={() => processItem(index)}
                    icon={<Eraser className="w-3.5 h-3.5" />}
                    className="w-full sm:w-auto justify-center"
                  >
                    Remove Background
                  </Button>
                )}

                {item.status === "done" && (
                  <div className="flex gap-2 flex-wrap">
                    <Button
                      size="sm"
                      onClick={() => downloadItem(item)}
                      icon={<Download className="w-3.5 h-3.5" />}
                      className="flex-1 sm:flex-none justify-center"
                    >
                      Download WebP
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      className="flex-1 sm:flex-none justify-center"
                      onClick={() => {
                        setItems((prev) =>
                          prev.map((it, i) =>
                            i === index ? { ...it, status: "idle", progress: 0, resultBlob: undefined, resultUrl: undefined } : it
                          )
                        );
                      }}
                    >
                      Process Again
                    </Button>
                  </div>
                )}

                {item.status === "error" && (
                  <div className="space-y-2">
                    <p className="text-xs text-red-500">{item.errorMsg}</p>
                    <Button size="sm" variant="danger" onClick={() => processItem(index)}>
                      Retry
                    </Button>
                  </div>
                )}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
