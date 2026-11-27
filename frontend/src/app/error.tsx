"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application runtime error:", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-20 bg-[#FAF8F5] dark:bg-[#090b0e]">
      <div className="max-w-md w-full bg-white dark:bg-[#141720] border border-[#EBE6DC] dark:border-[#1e2434] rounded-3xl p-8 text-center space-y-5 shadow-xl">
        <div className="h-14 w-14 mx-auto rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-500/30 flex items-center justify-center text-rose-600 dark:text-rose-400">
          <AlertTriangle className="h-7 w-7" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100">
            Something went wrong
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
            An unexpected error interrupted this page. You can retry safely or return to the homepage.
          </p>
          {error.digest && (
            <p className="text-[11px] font-mono text-stone-400 dark:text-stone-500 pt-1">
              Reference: {error.digest}
            </p>
          )}
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-[#10131c] border border-[#E5DFD5] dark:border-[#262d3d] text-stone-800 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-[#181d2a] text-sm font-semibold transition-colors"
          >
            <Home className="h-4 w-4" />
            <span>Back Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
