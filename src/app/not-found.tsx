"use client";

import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[65vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-gray-800 text-cyan-700 dark:text-cyan-400 flex items-center justify-center mx-auto mb-6">
          <SearchX className="w-8 h-8" aria-hidden="true" />
        </div>
        <h1 className="text-5xl font-bold text-slate-900 dark:text-slate-50 mb-3">404</h1>
        <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-200 mb-3">
          Halaman tidak ditemukan
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
          Halaman yang kamu cari tidak ada atau sudah dipindahkan.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-lg font-semibold bg-cyan-700 text-white hover:bg-cyan-800 dark:bg-cyan-400 dark:text-cyan-950 dark:hover:bg-cyan-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
