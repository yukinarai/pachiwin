import Link from "next/link";
import { formatDate, formatYen, gameTypeLabel } from "@/lib/utils";

export type RecordRow = {
  id: string;
  playedAt: Date;
  storeName: string;
  machineName: string;
  gameType: "PACHINKO" | "SLOT";
  investment: number;
  payout: number;
  profit: number;
};

export function RecordTable({ records }: { records: RecordRow[] }) {
  if (records.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
        記録がありません。「＋ 新規登録」から追加してください。
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-left text-xs text-slate-500">
            <th className="px-4 py-3 font-medium">来店日</th>
            <th className="px-4 py-3 font-medium">店舗 / 機種</th>
            <th className="px-4 py-3 font-medium">種別</th>
            <th className="px-4 py-3 text-right font-medium">投資</th>
            <th className="px-4 py-3 text-right font-medium">回収</th>
            <th className="px-4 py-3 text-right font-medium">収支</th>
            <th className="px-4 py-3"></th>
          </tr>
        </thead>
        <tbody>
          {records.map((r) => (
            <tr
              key={r.id}
              className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
            >
              <td className="whitespace-nowrap px-4 py-3 text-slate-600">
                {formatDate(r.playedAt)}
              </td>
              <td className="px-4 py-3">
                <div className="font-medium text-slate-900">{r.machineName}</div>
                <div className="text-xs text-slate-500">{r.storeName}</div>
              </td>
              <td className="px-4 py-3 text-slate-600">
                {gameTypeLabel(r.gameType)}
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-right text-slate-600">
                {formatYen(r.investment)}
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-right text-slate-600">
                {formatYen(r.payout)}
              </td>
              <td
                className={`whitespace-nowrap px-4 py-3 text-right font-semibold ${
                  r.profit >= 0 ? "text-emerald-600" : "text-red-600"
                }`}
              >
                {formatYen(r.profit)}
              </td>
              <td className="px-4 py-3 text-right">
                <Link
                  href={`/records/${r.id}/edit`}
                  className="text-xs font-medium text-slate-500 hover:text-slate-900"
                >
                  編集
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
