"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Critical global error:", error);
  }, [error]);

  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#090b0e] text-stone-100 flex items-center justify-center p-6 font-sans antialiased">
        <div className="max-w-md w-full bg-[#141720] border border-[#1e2434] rounded-3xl p-8 text-center space-y-5 shadow-2xl">
          <h1 className="text-2xl font-serif font-bold text-white">
            Traveller&apos;s encountered an unexpected error
          </h1>
          <p className="text-sm text-stone-400 leading-relaxed">
            Please reload the application to restore your session.
          </p>
          {error.digest && (
            <p className="text-xs font-mono text-stone-500">Ref: {error.digest}</p>
          )}
          <button
            type="button"
            onClick={() => reset()}
            className="px-6 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Reload Application
          </button>
        </div>
      </body>
    </html>
  );
}
