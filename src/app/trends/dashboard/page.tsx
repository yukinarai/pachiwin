import Link from "next/link";
import { prisma } from "@/lib/db";
import { isDbConnectionError } from "@/lib/db-error";
import { DbConnectionError } from "@/components/DbConnectionError";
import { formatDate } from "@/lib/utils";
import {
  buildMachineStreaks,
  buildPickFollowUps,
  buildEventCorrelation,
} from "@/lib/trend-analysis";

export const dynamic = "force-dynamic";

const statusLabel: Record<string, string> = {
  SLUMP: "凹んでる",
  RECOVERED: "回復した",
};

export default async function TrendDashboardPage() {
  let trends, picks, eventDays;
  try {
    [trends, picks, eventDays] = await Promise.all([
      prisma.machineTrend.findMany({
        select: { date: true, machineType: true, status: true },
      }),
      prisma.recommendedPick.findMany({
        select: { date: true, machineType: true, rating: true, source: true },
      }),
      prisma.eventDay.findMany({ select: { date: true } }),
    ]);
  } catch (e) {
    if (isDbConnectionError(e)) return <DbConnectionError />;
    throw e;
  }

  const streaks = buildMachineStreaks(trends);
  const slumpStreaks = streaks.filter((s) => s.status === "SLUMP");
  const pickSummary = buildPickFollowUps(picks, trends);
  const eventCorrelation = buildEventCorrelation(trends, eventDays);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-900">傾向ダッシュボード</h1>
        <Link href="/trends" className="text-sm text-slate-600 hover:text-slate-900">
          ← 記録一覧へ
        </Link>
      </div>

      <section>
        <h2 className="mb-2 text-sm font-semibold text-slate-900">
          凹み継続中の機種（連続日数順）
        </h2>
        {slumpStreaks.length === 0 ? (
          <p className="text-sm text-slate-500">
            凹み継続中の機種はありません（記録が無いか、全機種回復済みです）。
          </p>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-slate-500">
                <tr>
                  <th className="px-3 py-2">機種名</th>
                  <th className="px-3 py-2">連続凹み記録</th>
                  <th className="px-3 py-2">最終記録日</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {slumpStreaks.map((s) => (
                  <tr key={s.machineType}>
                    <td className="px-3 py-2 font-medium text-slate-900">
                      {s.machineType}
                    </td>
                    <td className="px-3 py-2">{s.streakDays} 回</td>
                    <td className="px-3 py-2 text-slate-500">
                      {formatDate(s.lastDate)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section>
        <div className="mb-2 flex items-baseline justify-between">
          <h2 className="text-sm font-semibold text-slate-900">
            おすすめ機種のその後
          </h2>
          {pickSummary.judgedCount > 0 && (
            <p className="text-xs text-slate-500">
              判定済み {pickSummary.judgedCount} 件中 回復{" "}
              {pickSummary.recoveredCount} 件（
              {pickSummary.recoveryRate.toFixed(1)}%）
            </p>
          )}
        </div>
        {pickSummary.followUps.length === 0 ? (
          <p className="text-sm text-slate-500">まだ記録がありません。</p>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-slate-500">
                <tr>
                  <th className="px-3 py-2">ピック日</th>
                  <th className="px-3 py-2">機種名</th>
                  <th className="px-3 py-2">評価</th>
                  <th className="px-3 py-2">参照元</th>
                  <th className="px-3 py-2">その後</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pickSummary.followUps.map((f, i) => (
                  <tr key={`${f.machineType}-${f.date.getTime()}-${i}`}>
                    <td className="px-3 py-2">{formatDate(f.date)}</td>
                    <td className="px-3 py-2 font-medium text-slate-900">
                      {f.machineType}
                    </td>
                    <td className="px-3 py-2">{f.rating ?? ""}</td>
                    <td className="px-3 py-2">{f.source ?? ""}</td>
                    <td className="px-3 py-2">
                      {f.nextStatus ? (
                        <span
                          className={
                            f.nextStatus === "RECOVERED"
                              ? "text-emerald-600"
                              : "text-rose-600"
                          }
                        >
                          {statusLabel[f.nextStatus]}
                          {f.nextDate ? `（${formatDate(f.nextDate)}）` : ""}
                        </span>
                      ) : (
                        <span className="text-slate-400">未判定</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-2 text-sm font-semibold text-slate-900">
          イベント日とRECOVERED率
        </h2>
        {eventCorrelation.eventCount === 0 && eventCorrelation.nonEventCount === 0 ? (
          <p className="text-sm text-slate-500">まだ記録がありません。</p>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <p className="text-xs text-slate-500">イベント日</p>
              <p className="text-2xl font-bold text-slate-900">
                {eventCorrelation.eventRecoveredRate.toFixed(1)}%
              </p>
              <p className="text-xs text-slate-500">
                回復率（{eventCorrelation.eventCount} 記録）
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <p className="text-xs text-slate-500">通常日</p>
              <p className="text-2xl font-bold text-slate-900">
                {eventCorrelation.nonEventRecoveredRate.toFixed(1)}%
              </p>
              <p className="text-xs text-slate-500">
                回復率（{eventCorrelation.nonEventCount} 記録）
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
