import Link from "next/link";
import { prisma } from "@/lib/db";
import { isDbConnectionError } from "@/lib/db-error";
import { DbConnectionError } from "@/components/DbConnectionError";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

const statusLabel: Record<string, string> = {
  SLUMP: "凹んでる",
  RECOVERED: "回復した",
};

export default async function TrendsPage() {
  let trends, picks, eventDays;
  try {
    [trends, picks, eventDays] = await Promise.all([
      prisma.machineTrend.findMany({
        orderBy: [{ date: "desc" }, { createdAt: "desc" }],
        take: 30,
      }),
      prisma.recommendedPick.findMany({
        orderBy: [{ date: "desc" }, { createdAt: "desc" }],
        take: 30,
      }),
      prisma.eventDay.findMany({ orderBy: { date: "desc" }, take: 30 }),
    ]);
  } catch (e) {
    if (isDbConnectionError(e)) return <DbConnectionError />;
    throw e;
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-900">傾向記録</h1>
        <div className="flex items-center gap-3">
          <Link
            href="/trends/dashboard"
            className="text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            傾向ダッシュボードへ →
          </Link>
          <Link
            href="/trends/new"
            className="rounded-md bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white hover:bg-slate-700"
          >
            ＋ 日次記録を追加
          </Link>
        </div>
      </div>

      <section>
        <h2 className="mb-2 text-sm font-semibold text-slate-900">
          機種の状態
        </h2>
        {trends.length === 0 ? (
          <p className="text-sm text-slate-500">まだ記録がありません。</p>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-slate-500">
                <tr>
                  <th className="px-3 py-2">日付</th>
                  <th className="px-3 py-2">機種名</th>
                  <th className="px-3 py-2">状態</th>
                  <th className="px-3 py-2">メモ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {trends.map((t) => (
                  <tr key={t.id}>
                    <td className="px-3 py-2">{formatDate(t.date)}</td>
                    <td className="px-3 py-2">{t.machineType}</td>
                    <td className="px-3 py-2">{statusLabel[t.status]}</td>
                    <td className="px-3 py-2 text-slate-500">
                      {t.memo ?? ""}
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
          おすすめ機種
        </h2>
        {picks.length === 0 ? (
          <p className="text-sm text-slate-500">まだ記録がありません。</p>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-slate-500">
                <tr>
                  <th className="px-3 py-2">日付</th>
                  <th className="px-3 py-2">機種名</th>
                  <th className="px-3 py-2">評価</th>
                  <th className="px-3 py-2">参照元</th>
                  <th className="px-3 py-2">メモ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {picks.map((p) => (
                  <tr key={p.id}>
                    <td className="px-3 py-2">{formatDate(p.date)}</td>
                    <td className="px-3 py-2">{p.machineType}</td>
                    <td className="px-3 py-2">{p.rating ?? ""}</td>
                    <td className="px-3 py-2">{p.source ?? ""}</td>
                    <td className="px-3 py-2 text-slate-500">
                      {p.memo ?? ""}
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
          イベント日
        </h2>
        {eventDays.length === 0 ? (
          <p className="text-sm text-slate-500">まだ記録がありません。</p>
        ) : (
          <ul className="space-y-1 text-sm">
            {eventDays.map((e) => (
              <li
                key={e.id}
                className="rounded-md border border-slate-200 bg-white px-3 py-2"
              >
                {formatDate(e.date)}
                {e.label ? ` — ${e.label}` : ""}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
