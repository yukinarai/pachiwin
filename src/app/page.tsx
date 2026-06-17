import Link from "next/link";
import { prisma } from "@/lib/db";
import {
  buildGrouped,
  buildMonthlySeries,
  buildSummary,
} from "@/lib/aggregate";
import { MonthlyChart } from "@/components/charts/MonthlyChart";
import { GroupedBarChart } from "@/components/charts/GroupedBarChart";
import { DbConnectionError } from "@/components/DbConnectionError";
import { isDbConnectionError } from "@/lib/db-error";
import { formatYen } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  let records;
  try {
    records = await prisma.record.findMany({
      orderBy: { playedAt: "asc" },
    });
  } catch (e) {
    if (isDbConnectionError(e)) return <DbConnectionError />;
    throw e;
  }

  const summary = buildSummary(records);
  const monthly = buildMonthlySeries(records);
  const byMachine = buildGrouped(records, "machineName");
  const byStore = buildGrouped(records, "storeName");

  if (records.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-white p-12 text-center">
        <p className="text-slate-600">まだ記録がありません。</p>
        <Link
          href="/records/new"
          className="mt-4 inline-block rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
        >
          最初の記録を追加する
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold text-slate-900">ダッシュボード</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="累計収支"
          value={formatYen(summary.totalProfit)}
          accent={summary.totalProfit >= 0 ? "positive" : "negative"}
        />
        <StatCard label="来店回数" value={`${summary.visitCount} 回`} />
        <StatCard
          label="勝率"
          value={`${summary.winRate.toFixed(1)}%`}
          sub={`${summary.winCount} / ${summary.visitCount} 勝`}
        />
        <StatCard
          label="回収率"
          value={`${summary.recoveryRate.toFixed(1)}%`}
          sub={`投資 ${formatYen(summary.totalInvestment)}`}
        />
      </div>

      <Panel title="月別収支 / 累計推移">
        <MonthlyChart data={monthly} />
      </Panel>

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="機種別収支">
          <GroupedBarChart data={byMachine} />
        </Panel>
        <Panel title="店舗別収支">
          <GroupedBarChart data={byStore} />
        </Panel>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: string;
  sub?: string;
  accent?: "positive" | "negative";
}) {
  const valueColor =
    accent === "positive"
      ? "text-emerald-600"
      : accent === "negative"
        ? "text-red-600"
        : "text-slate-900";
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="text-xs font-medium text-slate-500">{label}</div>
      <div className={`mt-1 text-2xl font-bold ${valueColor}`}>{value}</div>
      {sub && <div className="mt-1 text-xs text-slate-400">{sub}</div>}
    </div>
  );
}

function Panel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4">
      <h2 className="mb-3 text-sm font-semibold text-slate-700">{title}</h2>
      {children}
    </section>
  );
}
