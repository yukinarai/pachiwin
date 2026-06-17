"use client";

import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { MonthlyPoint } from "@/lib/aggregate";

const yen = (v: number) => `¥${v.toLocaleString("ja-JP")}`;

export function MonthlyChart({ data }: { data: MonthlyPoint[] }) {
  if (data.length === 0) return <EmptyChart />;
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={data}
          margin={{ top: 8, right: 8, bottom: 0, left: 8 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis
            tick={{ fontSize: 11 }}
            width={70}
            tickFormatter={(v) => `${(v / 1000).toLocaleString()}k`}
          />
          <Tooltip formatter={(v: number) => yen(v)} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="profit" name="月別収支" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
          <Line
            type="monotone"
            dataKey="cumulative"
            name="累計収支"
            stroke="#f97316"
            strokeWidth={2}
            dot={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

function EmptyChart() {
  return (
    <div className="flex h-72 items-center justify-center text-sm text-slate-400">
      データがありません
    </div>
  );
}
