"use client";

import { useCallback, useSyncExternalStore } from "react";

export interface CompareTourItem {
  id: string;
  slug: string;
  title: string;
  destination: string;
  coverImageUrl: string;
  basePrice: number;
  discountPrice?: number | null;
  depositAmount?: number;
  durationDays: number;
  durationNights?: number;
  maxGroupSize?: number;
  difficulty?: string;
  category?: string;
  idealSeason?: string;
  startCity?: string;
  averageRating?: number;
  reviewCount?: number;
  highlights?: string[];
}

export const MAX_COMPARE_ITEMS = 3;
const STORAGE_KEY = "tourflow_compare_v1";
const SYNC_EVENT = "tourflow:compare-updated";

const EMPTY_COMPARE: CompareTourItem[] = [];
let cachedCompareRaw: string | null = null;
let cachedCompareParsed: CompareTourItem[] = EMPTY_COMPARE;

function readCompareList(): CompareTourItem[] {
  if (typeof window === "undefined") return EMPTY_COMPARE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedCompareRaw) return cachedCompareParsed;
    cachedCompareRaw = raw;
    if (!raw) {
      cachedCompareParsed = EMPTY_COMPARE;
      return cachedCompareParsed;
    }
    const parsed = JSON.parse(raw);
    cachedCompareParsed = Array.isArray(parsed) ? parsed.slice(0, MAX_COMPARE_ITEMS) : EMPTY_COMPARE;
    return cachedCompareParsed;
  } catch {
    return EMPTY_COMPARE;
  }
}

function getServerCompareSnapshot(): CompareTourItem[] {
  return EMPTY_COMPARE;
}

function subscribeCompareStore(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(SYNC_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(SYNC_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function writeCompareList(items: CompareTourItem[]) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(items);
    cachedCompareRaw = raw;
    cachedCompareParsed = items;
    window.localStorage.setItem(STORAGE_KEY, raw);
    window.dispatchEvent(new CustomEvent(SYNC_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

export function useTourCompare() {
  const items = useSyncExternalStore(subscribeCompareStore, readCompareList, getServerCompareSnapshot);

  const isInCompare = useCallback(
    (tourId: string) => items.some((item) => item.id === tourId),
    [items]
  );

  const toggleCompare = useCallback(
    (tour: CompareTourItem): { added: boolean; limitReached?: boolean } => {
      const current = readCompareList();
      if (current.some((item) => item.id === tour.id)) {
        const updated = current.filter((item) => item.id !== tour.id);
        writeCompareList(updated);
        return { added: false };
      }

      if (current.length >= MAX_COMPARE_ITEMS) {
        return { added: false, limitReached: true };
      }

      const updated = [...current, tour];
      writeCompareList(updated);
      return { added: true };
    },
    []
  );

  const removeFromCompare = useCallback((tourId: string) => {
    const updated = readCompareList().filter((item) => item.id !== tourId);
    writeCompareList(updated);
  }, []);

  const clearCompare = useCallback(() => {
    writeCompareList([]);
  }, []);

  return {
    items,
    count: items.length,
    maxItems: MAX_COMPARE_ITEMS,
    isInCompare,
    toggleCompare,
    removeFromCompare,
    clearCompare,
  };
}
