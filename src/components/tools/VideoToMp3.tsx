"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FFmpeg } from "@ffmpeg/ffmpeg";
import { fetchFile } from "@ffmpeg/util";
import { ensureFFmpegLoaded } from "@/lib/ffmpeg";
import { Download, X, Settings2, Music } from "lucide-react";
import DropZone from "@/components/ui/DropZone";
import ProgressBar from "@/components/ui/ProgressBar";
import Button from "@/components/ui/Button";
import { formatFileSize, downloadBlob } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";

interface VideoEntry {
  file: File;
  previewUrl: string;
  outputBlob?: Blob;
  outputSize?: number;
  status: "idle" | "loading-ffmpeg" | "processing" | "done" | "error";
  progress: number;
  error?: string;
}

const BITRATE_OPTIONS = [
  { label: "128 kbps", value: "128k" },
  { label: "192 kbps (recommended)", value: "192k" },
  { label: "256 kbps", value: "256k" },
  { label: "320 kbps (best)", value: "320k" },
];

export default function VideoToMp3Tool() {
  const { locale } = useLanguage();
  const isId = locale === "id";
  const [entries, setEntries] = useState<VideoEntry[]>([]);
  const [bitrate, setBitrate] = useState("192k");
  const ffmpegRef = useRef<FFmpeg | null>(null);

  const getFFmpeg = useCallback(async (): Promise<FFmpeg> => {
    const ffmpeg = await ensureFFmpegLoaded(ffmpegRef.current);
    ffmpegRef.current = ffmpeg;
    return ffmpeg;
  }, []);

  const handleFiles = useCallback((newFiles: File[]) => {
    const videoFiles = newFiles.filter(
      (f) => f.type.startsWith("video/") || /\.(mp4|webm|mov|avi|mkv|m4v)$/i.test(f.name)
    );
    const newEntries: VideoEntry[] = videoFiles.map((f) => ({
      file: f,
      previewUrl: URL.createObjectURL(f),
      status: "idle",
      progress: 0,
    }));
    setEntries((prev) => [...prev, ...newEntries]);
  }, []);

  const extract = useCallback(
    async (index: number) => {
      setEntries((prev) =>
        prev.map((e, i) => (i === index ? { ...e, status: "loading-ffmpeg", progress: 0, error: undefined } : e))
      );

      let ffmpeg: FFmpeg | null = null;
      const onProgress = ({ progress }: { progress: number }) => {
        if (!Number.isFinite(progress)) return;
        const next = Math.max(5, Math.min(95, Math.round(progress * 100)));
        setEntries((prev) =>
          prev.map((e, i) =>
            i === index ? { ...e, progress: Math.max(e.progress, next) } : e
          )
        );
      };

      try {
        ffmpeg = await getFFmpeg();

        setEntries((prev) =>
          prev.map((e, i) => (i === index ? { ...e, status: "processing", progress: 5 } : e))
        );

        ffmpeg.on("progress", onProgress);

        const entry = entries[index];
        const ext = entry.file.name.split(".").pop() || "mp4";
        const inputName = `input.${ext}`;

        await ffmpeg.writeFile(inputName, await fetchFile(entry.file));

        await ffmpeg.exec([
          "-i", inputName,
          "-vn",
          "-acodec", "libmp3lame",
          "-b:a", bitrate,
          "output.mp3",
        ]);

        const data = await ffmpeg.readFile("output.mp3");
        const blob = new Blob([data as unknown as BlobPart], { type: "audio/mpeg" });

        await ffmpeg.deleteFile(inputName);
        await ffmpeg.deleteFile("output.mp3");

        setEntries((prev) =>
          prev.map((e, i) =>
            i === index
              ? { ...e, outputBlob: blob, outputSize: blob.size, status: "done", progress: 100 }
              : e
          )
        );
      } catch (err) {
        const message = err instanceof Error ? err.message : "Extraction failed";
        setEntries((prev) =>
          prev.map((e, i) => (i === index ? { ...e, status: "error", progress: 0, error: message } : e))
        );
      } finally {
        ffmpeg?.off("progress", onProgress);
      }
    },
    [entries, getFFmpeg, bitrate]
  );

  const remove = (index: number) => {
    setEntries((prev) => {
      const e = prev[index];
      if (e.previewUrl) URL.revokeObjectURL(e.previewUrl);
      return prev.filter((_, i) => i !== index);
    });
  };

  const downloadEntry = (entry: VideoEntry) => {
    if (!entry.outputBlob) return;
    const name = entry.file.name.replace(/\.[^/.]+$/, "");
    downloadBlob(entry.outputBlob, `${name}.mp3`);
  };

  return (
    <div className="space-y-6">
      {/* Settings */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-slate-200 dark:border-gray-700 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-5">
          <Settings2 className="w-4 h-4 text-violet-500" />
          <h2 className="font-semibold text-gray-900 dark:text-white text-sm">
            {isId ? "Kualitas Audio" : "Audio Quality"}
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {BITRATE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setBitrate(opt.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                bitrate === opt.value
                  ? "bg-cyan-700 border-cyan-700 text-white dark:bg-cyan-400 dark:border-cyan-400 dark:text-cyan-950"
                  : "border-slate-300 dark:border-gray-700 text-slate-700 dark:text-slate-300 hover:border-cyan-700 dark:hover:border-cyan-400"
              }`}
            >
              {opt.value === "192k"
                ? isId ? "192 kbps (disarankan)" : opt.label
                : opt.value === "320k"
                ? isId ? "320 kbps (terbaik)" : opt.label
                : opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Drop Zone */}
      <DropZone
        onFiles={handleFiles}
        accept="video/mp4,video/webm,video/quicktime,video/x-matroska,.mp4,.webm,.mov,.mkv,.m4v"
        multiple={true}
        label={isId ? "Lepaskan file video di sini" : "Drop video files here"}
      />

      {/* File List */}
      <AnimatePresence>
        {entries.map((entry, index) => (
          <motion.div
            key={entry.file.name + index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white dark:bg-gray-900 rounded-2xl border border-slate-200 dark:border-gray-700 p-4 shadow-sm"
          >
            <div className="flex items-start gap-4">
              {/* Video thumbnail */}
              <div className="w-24 h-16 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 flex-shrink-0 flex items-center justify-center">
                <video src={entry.previewUrl} className="w-full h-full object-cover" muted />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{entry.file.name}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  {formatFileSize(entry.file.size)}
                  {entry.outputSize && (
                    <span className="ml-2 text-violet-500 font-medium">→ {formatFileSize(entry.outputSize)} MP3</span>
                  )}
                </p>

                {(entry.status === "loading-ffmpeg" || entry.status === "processing") && (
                  <ProgressBar
                    className="mt-3"
                    value={entry.progress}
                    indeterminate={entry.status === "loading-ffmpeg"}
                    label={
                      entry.status === "loading-ffmpeg"
                        ? isId ? "Memuat engine FFmpeg..." : "Loading FFmpeg engine..."
                        : isId ? "Mengekstrak audio MP3..." : "Extracting MP3 audio..."
                    }
                    detail={
                      entry.status === "loading-ffmpeg"
                        ? isId
                          ? "Pemakaian pertama mengunduh runtime WebAssembly sekali"
                          : "First run downloads WebAssembly runtime once"
                        : undefined
                    }
                  />
                )}

                {entry.status === "error" && (
                  <p className="text-xs text-red-700 dark:text-red-400 mt-1">
                    {entry.error ?? (isId ? "Ekstraksi gagal" : "Extraction failed")}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                {entry.status === "idle" && (
                  <Button size="sm" onClick={() => extract(index)}>
                    <Music className="w-3.5 h-3.5 mr-1" aria-hidden="true" /> {isId ? "Ekstrak" : "Extract"}
                  </Button>
                )}
                {entry.status === "done" && (
                  <Button size="sm" onClick={() => downloadEntry(entry)}>
                    <Download className="w-3.5 h-3.5 mr-1" aria-hidden="true" /> {isId ? "Unduh MP3" : "Download MP3"}
                  </Button>
                )}
                {entry.status === "error" && (
                  <Button size="sm" variant="secondary" onClick={() => extract(index)}>
                    {isId ? "Coba Lagi" : "Retry"}
                  </Button>
                )}
                <button
                  type="button"
                  aria-label={`${isId ? "Hapus" : "Remove"} ${entry.file.name}`}
                  onClick={() => remove(index)}
                  className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-slate-600 dark:text-slate-400 hover:text-red-700 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950 transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {entries.length > 1 && entries.some((e) => e.status === "idle") && (
        <div className="flex justify-center">
          <Button onClick={() => entries.forEach((e, i) => e.status === "idle" && extract(i))}>
            {isId ? "Ekstrak Semua" : "Extract All"}
          </Button>
        </div>
      )}
    </div>
  );
}
