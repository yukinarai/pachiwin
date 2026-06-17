import { monthKey } from "./utils";

export type AggregatableRecord = {
  playedAt: Date;
  storeName: string;
  machineName: string;
  investment: number;
  payout: number;
  profit: number;
};

export type Summary = {
  totalProfit: number;
  totalInvestment: number;
  totalPayout: number;
  visitCount: number;
  winCount: number;
  winRate: number; // 0–100
  recoveryRate: number; // payout / investment * 100
};

export type MonthlyPoint = {
  month: string; // "YYYY-MM"
  profit: number;
  cumulative: number;
};

export type GroupedPoint = {
  name: string;
  profit: number;
  count: number;
};

export function buildSummary(records: AggregatableRecord[]): Summary {
  const totalInvestment = sum(records, (r) => r.investment);
  const totalPayout = sum(records, (r) => r.payout);
  const totalProfit = sum(records, (r) => r.profit);
  const winCount = records.filter((r) => r.profit > 0).length;
  const visitCount = records.length;
  return {
    totalProfit,
    totalInvestment,
    totalPayout,
    visitCount,
    winCount,
    winRate: visitCount === 0 ? 0 : (winCount / visitCount) * 100,
    recoveryRate:
      totalInvestment === 0 ? 0 : (totalPayout / totalInvestment) * 100,
  };
}

/** Monthly profit + running cumulative profit, ordered oldest → newest. */
export function buildMonthlySeries(
  records: AggregatableRecord[],
): MonthlyPoint[] {
  const byMonth = new Map<string, number>();
  for (const r of records) {
    const key = monthKey(r.playedAt);
    byMonth.set(key, (byMonth.get(key) ?? 0) + r.profit);
  }
  const months = [...byMonth.keys()].sort();
  let cumulative = 0;
  return months.map((month) => {
    const profit = byMonth.get(month) ?? 0;
    cumulative += profit;
    return { month, profit, cumulative };
  });
}

/** Profit grouped by an arbitrary key (machine or store), top `limit` by |profit|. */
export function buildGrouped(
  records: AggregatableRecord[],
  key: "machineName" | "storeName",
  limit = 8,
): GroupedPoint[] {
  const map = new Map<string, GroupedPoint>();
  for (const r of records) {
    const name = r[key];
    const cur = map.get(name) ?? { name, profit: 0, count: 0 };
    cur.profit += r.profit;
    cur.count += 1;
    map.set(name, cur);
  }
  return [...map.values()]
    .sort((a, b) => Math.abs(b.profit) - Math.abs(a.profit))
    .slice(0, limit);
}

function sum<T>(items: T[], pick: (item: T) => number): number {
  return items.reduce((acc, item) => acc + pick(item), 0);
}
