import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind class names, resolving conflicts. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const JST = "Asia/Tokyo";

/** Format an integer yen amount as e.g. "¥-12,300". */
export function formatYen(amount: number): string {
  return `¥${amount.toLocaleString("ja-JP")}`;
}

/** Format a Date as "YYYY-MM-DD" in JST. */
export function formatDate(date: Date): string {
  const parts = new Intl.DateTimeFormat("ja-JP", {
    timeZone: JST,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

/** Return "YYYY-MM" month key for a Date in JST (used for grouping). */
export function monthKey(date: Date): string {
  return formatDate(date).slice(0, 7);
}

/** Convert a Date to the "YYYY-MM-DD" value expected by <input type="date"> in JST. */
export function toDateInputValue(date: Date): string {
  return formatDate(date);
}

/** Japanese label for a GameType enum value. */
export function gameTypeLabel(gameType: "PACHINKO" | "SLOT"): string {
  return gameType === "SLOT" ? "パチスロ" : "パチンコ";
}
