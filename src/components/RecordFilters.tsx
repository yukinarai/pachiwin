import Link from "next/link";
import type { RecordFilters as Filters } from "@/lib/records";

const inputClass =
  "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:border-slate-500 focus:outline-none";
const labelClass = "block text-xs font-medium text-slate-500 mb-1";

// Plain GET form: submitting updates the URL search params, which the
// server component reads to filter records. Works without JavaScript.
export function RecordFilters({ filters }: { filters: Filters }) {
  return (
    <form method="get" className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className={labelClass} htmlFor="q">
            キーワード
          </label>
          <input
            id="q"
            name="q"
            type="text"
            defaultValue={filters.q ?? ""}
            placeholder="店舗・機種・メモ"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="gameType">
            種別
          </label>
          <select
            id="gameType"
            name="gameType"
            defaultValue={filters.gameType ?? ""}
            className={inputClass}
          >
            <option value="">すべて</option>
            <option value="PACHINKO">パチンコ</option>
            <option value="SLOT">パチスロ</option>
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="store">
            店舗
          </label>
          <input
            id="store"
            name="store"
            type="text"
            defaultValue={filters.store ?? ""}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="machine">
            機種
          </label>
          <input
            id="machine"
            name="machine"
            type="text"
            defaultValue={filters.machine ?? ""}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="from">
            期間（開始）
          </label>
          <input
            id="from"
            name="from"
            type="date"
            defaultValue={filters.from ?? ""}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="to">
            期間（終了）
          </label>
          <input
            id="to"
            name="to"
            type="date"
            defaultValue={filters.to ?? ""}
            className={inputClass}
          />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <button
          type="submit"
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
        >
          絞り込む
        </button>
        <Link
          href="/records"
          className="text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          クリア
        </Link>
      </div>
    </form>
  );
}
