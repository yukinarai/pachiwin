import { TrendStatus } from "@prisma/client";
import { formatDate } from "./utils";

export type MachineTrendRecord = {
  date: Date;
  machineType: string;
  status: TrendStatus;
};

export type RecommendedPickRecord = {
  date: Date;
  machineType: string;
  rating: string | null;
  source: string | null;
};

export type EventDayRecord = {
  date: Date;
};

export type MachineStreak = {
  machineType: string;
  status: TrendStatus;
  streakDays: number; // consecutive most-recent records sharing `status`
  lastDate: Date;
};

/**
 * For each machine, look at its trend records newest → oldest and count how
 * many at the start share the same status as the latest one. A long SLUMP
 * streak is the "still hasn't recovered" signal we want surfaced.
 */
export function buildMachineStreaks(
  trends: MachineTrendRecord[],
): MachineStreak[] {
  const byMachine = new Map<string, MachineTrendRecord[]>();
  for (const t of trends) {
    const list = byMachine.get(t.machineType) ?? [];
    list.push(t);
    byMachine.set(t.machineType, list);
  }

  const streaks: MachineStreak[] = [];
  for (const [machineType, records] of byMachine) {
    const sorted = [...records].sort(
      (a, b) => b.date.getTime() - a.date.getTime(),
    );
    const status = sorted[0].status;
    let streakDays = 0;
    for (const r of sorted) {
      if (r.status !== status) break;
      streakDays += 1;
    }
    streaks.push({ machineType, status, streakDays, lastDate: sorted[0].date });
  }

  // Longest-slumping machines first, then longest-recovered, alphabetical tiebreak.
  return streaks.sort((a, b) => {
    if (a.status !== b.status) return a.status === "SLUMP" ? -1 : 1;
    if (b.streakDays !== a.streakDays) return b.streakDays - a.streakDays;
    return a.machineType.localeCompare(b.machineType, "ja");
  });
}

export type PickFollowUp = {
  date: Date;
  machineType: string;
  rating: string | null;
  source: string | null;
  nextStatus: TrendStatus | null; // first trend status recorded after the pick
  nextDate: Date | null;
};

export type PickFollowUpSummary = {
  followUps: PickFollowUp[];
  judgedCount: number; // picks that already have a later trend record
  recoveredCount: number;
  recoveryRate: number; // recoveredCount / judgedCount * 100 (0 if judgedCount === 0)
};

/**
 * Matches each recommended pick to the next trend record for the same
 * machine (by calendar date, JST) so we can see whether picks tend to pan out.
 */
export function buildPickFollowUps(
  picks: RecommendedPickRecord[],
  trends: MachineTrendRecord[],
): PickFollowUpSummary {
  const byMachine = new Map<string, MachineTrendRecord[]>();
  for (const t of trends) {
    const list = byMachine.get(t.machineType) ?? [];
    list.push(t);
    byMachine.set(t.machineType, list);
  }
  for (const list of byMachine.values()) {
    list.sort((a, b) => a.date.getTime() - b.date.getTime());
  }

  const followUps: PickFollowUp[] = picks
    .map((p) => {
      const candidates = byMachine.get(p.machineType) ?? [];
      const pickKey = formatDate(p.date);
      const next = candidates.find((t) => formatDate(t.date) > pickKey);
      return {
        date: p.date,
        machineType: p.machineType,
        rating: p.rating,
        source: p.source,
        nextStatus: next?.status ?? null,
        nextDate: next?.date ?? null,
      };
    })
    .sort((a, b) => b.date.getTime() - a.date.getTime());

  const judged = followUps.filter((f) => f.nextStatus !== null);
  const recoveredCount = judged.filter(
    (f) => f.nextStatus === TrendStatus.RECOVERED,
  ).length;

  return {
    followUps,
    judgedCount: judged.length,
    recoveredCount,
    recoveryRate: judged.length === 0 ? 0 : (recoveredCount / judged.length) * 100,
  };
}

export type EventCorrelation = {
  eventRecoveredRate: number;
  eventCount: number;
  nonEventRecoveredRate: number;
  nonEventCount: number;
};

/** Compares the RECOVERED rate of trend records on event days vs. other days. */
export function buildEventCorrelation(
  trends: MachineTrendRecord[],
  eventDays: EventDayRecord[],
): EventCorrelation {
  const eventDateKeys = new Set(eventDays.map((e) => formatDate(e.date)));

  const eventTrends = trends.filter((t) => eventDateKeys.has(formatDate(t.date)));
  const nonEventTrends = trends.filter(
    (t) => !eventDateKeys.has(formatDate(t.date)),
  );

  const recoveredRate = (list: MachineTrendRecord[]) =>
    list.length === 0
      ? 0
      : (list.filter((t) => t.status === TrendStatus.RECOVERED).length /
          list.length) *
        100;

  return {
    eventRecoveredRate: recoveredRate(eventTrends),
    eventCount: eventTrends.length,
    nonEventRecoveredRate: recoveredRate(nonEventTrends),
    nonEventCount: nonEventTrends.length,
  };
}
