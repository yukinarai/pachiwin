import type { Prisma } from "@prisma/client";

export type RecordFilters = {
  from?: string; // "YYYY-MM-DD"
  to?: string; // "YYYY-MM-DD"
  store?: string;
  machine?: string;
  gameType?: "PACHINKO" | "SLOT";
  q?: string;
};

/** Extract filter values from URL search params (string | string[] | undefined). */
export function parseFilters(
  searchParams: Record<string, string | string[] | undefined>,
): RecordFilters {
  const one = (v: string | string[] | undefined) =>
    (Array.isArray(v) ? v[0] : v)?.trim() || undefined;

  const gameTypeRaw = one(searchParams.gameType);
  const gameType =
    gameTypeRaw === "PACHINKO" || gameTypeRaw === "SLOT"
      ? gameTypeRaw
      : undefined;

  return {
    from: one(searchParams.from),
    to: one(searchParams.to),
    store: one(searchParams.store),
    machine: one(searchParams.machine),
    gameType,
    q: one(searchParams.q),
  };
}

/** Translate filters into a Prisma `where` clause. Dates are interpreted as JST. */
export function buildWhere(filters: RecordFilters): Prisma.RecordWhereInput {
  const where: Prisma.RecordWhereInput = {};

  if (filters.from || filters.to) {
    where.playedAt = {};
    if (filters.from) {
      where.playedAt.gte = jstStartOfDay(filters.from);
    }
    if (filters.to) {
      where.playedAt.lte = jstEndOfDay(filters.to);
    }
  }

  if (filters.store) {
    where.storeName = { contains: filters.store, mode: "insensitive" };
  }
  if (filters.machine) {
    where.machineName = { contains: filters.machine, mode: "insensitive" };
  }
  if (filters.gameType) {
    where.gameType = filters.gameType;
  }
  if (filters.q) {
    where.OR = [
      { storeName: { contains: filters.q, mode: "insensitive" } },
      { machineName: { contains: filters.q, mode: "insensitive" } },
      { memo: { contains: filters.q, mode: "insensitive" } },
    ];
  }

  return where;
}

// JST is UTC+9 with no DST, so a fixed offset is safe.
function jstStartOfDay(ymd: string): Date {
  return new Date(`${ymd}T00:00:00+09:00`);
}
function jstEndOfDay(ymd: string): Date {
  return new Date(`${ymd}T23:59:59.999+09:00`);
}

export function hasActiveFilters(filters: RecordFilters): boolean {
  return Object.values(filters).some((v) => v !== undefined && v !== "");
}

/** Build a query string from filters (drops empty values). */
export function filtersToQuery(filters: RecordFilters): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value) params.set(key, value);
  }
  const s = params.toString();
  return s ? `?${s}` : "";
}
