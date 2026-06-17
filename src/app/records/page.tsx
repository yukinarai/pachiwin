import { prisma } from "@/lib/db";
import { RecordFilters } from "@/components/RecordFilters";
import { RecordTable } from "@/components/RecordTable";
import {
  buildWhere,
  filtersToQuery,
  hasActiveFilters,
  parseFilters,
} from "@/lib/records";
import { DbConnectionError } from "@/components/DbConnectionError";
import { isDbConnectionError } from "@/lib/db-error";
import { formatYen } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function RecordsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const filters = parseFilters(sp);
  const where = buildWhere(filters);

  let records;
  try {
    records = await prisma.record.findMany({
      where,
      orderBy: { playedAt: "desc" },
    });
  } catch (e) {
    if (isDbConnectionError(e)) return <DbConnectionError />;
    throw e;
  }

  const totalProfit = records.reduce((acc, r) => acc + r.profit, 0);
  const exportHref = `/api/records/export${filtersToQuery(filters)}`;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold text-slate-900">記録一覧</h1>
        <a
          href={exportHref}
          className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          CSVエクスポート
        </a>
      </div>

      <RecordFilters filters={filters} />

      <div className="flex items-center justify-between text-sm text-slate-600">
        <span>
          {records.length} 件
          {hasActiveFilters(filters) && "（絞り込み中）"}
        </span>
        <span>
          合計収支:{" "}
          <span
            className={`font-semibold ${
              totalProfit >= 0 ? "text-emerald-600" : "text-red-600"
            }`}
          >
            {formatYen(totalProfit)}
          </span>
        </span>
      </div>

      <RecordTable records={records} />
    </div>
  );
}
