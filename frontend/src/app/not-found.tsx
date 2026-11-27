import Link from "next/link";
import { Compass, Home, MapPin } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-6 py-20 bg-[#FAF8F5] dark:bg-[#090b0e]">
      <div className="max-w-lg w-full bg-white dark:bg-[#141720] border border-[#EBE6DC] dark:border-[#1e2434] rounded-3xl p-8 sm:p-10 text-center space-y-6 shadow-xl">
        <div className="h-16 w-16 mx-auto rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-center text-emerald-700 dark:text-emerald-400">
          <Compass className="h-8 w-8" />
        </div>
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400">
            404 · Trail Not Found
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 dark:text-stone-100">
            This destination isn&apos;t on our map
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
            The page or itinerary you&apos;re looking for may have moved or been archived. Explore our curated Bangladesh circuits instead.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors"
          >
            <Home className="h-4 w-4" />
            <span>Go Home</span>
          </Link>
          <Link
            href="/destinations"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white dark:bg-[#10131c] border border-[#E5DFD5] dark:border-[#262d3d] text-stone-800 dark:text-stone-200 hover:bg-stone-50 dark:hover:bg-[#181d2a] text-sm font-semibold transition-colors"
          >
            <MapPin className="h-4 w-4" />
            <span>Explore Destinations</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
