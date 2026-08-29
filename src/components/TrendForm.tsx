"use client";

import { useActionState, useRef, useState } from "react";
import Link from "next/link";
import type { FormState } from "@/app/trends/actions";

type Action = (prev: FormState, formData: FormData) => Promise<FormState>;

const inputClass =
  "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:border-slate-500 focus:outline-none";
const labelClass = "block text-sm font-medium text-slate-700 mb-1";

export function TrendForm({
  action,
  defaultDate,
}: {
  action: Action;
  defaultDate: string;
}) {
  const [state, formAction, pending] = useActionState<FormState, FormData>(
    action,
    {},
  );
  const rowKeyRef = useRef(0);
  const nextRowKey = () => ++rowKeyRef.current;

  const [trendRows, setTrendRows] = useState<number[]>([nextRowKey()]);
  const [pickRows, setPickRows] = useState<number[]>([]);
  const [isEventDay, setIsEventDay] = useState(false);

  return (
    <form action={formAction} className="space-y-6">
      {state.error && (
        <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.error}
        </p>
      )}

      <div>
        <label className={labelClass} htmlFor="date">
          日付
        </label>
        <input
          id="date"
          name="date"
          type="date"
          required
          defaultValue={defaultDate}
          className={`${inputClass} max-w-xs`}
        />
      </div>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900">
          機種の状態（凹んでる／回復した）
        </h2>
        {trendRows.map((key) => (
          <div
            key={key}
            className="grid items-start gap-2 rounded-md border border-slate-200 p-3 sm:grid-cols-[2fr_1fr_2fr_auto]"
          >
            <div>
              <label className={labelClass}>機種名</label>
              <input
                name="trend_machineType"
                type="text"
                placeholder="マイジャグラーV"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>状態</label>
              <select
                name="trend_status"
                defaultValue="SLUMP"
                className={inputClass}
              >
                <option value="SLUMP">凹んでる</option>
                <option value="RECOVERED">回復した</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>メモ（任意）</label>
              <input name="trend_memo" type="text" className={inputClass} />
            </div>
            <button
              type="button"
              onClick={() =>
                setTrendRows((rows) => rows.filter((r) => r !== key))
              }
              className="mt-6 text-sm text-slate-400 hover:text-red-600"
            >
              削除
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => setTrendRows((rows) => [...rows, nextRowKey()])}
          className="text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          ＋ 機種を追加
        </button>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900">
          おすすめ機種（任意）
        </h2>
        {pickRows.map((key) => (
          <div
            key={key}
            className="grid items-start gap-2 rounded-md border border-slate-200 p-3 sm:grid-cols-[2fr_1fr_2fr_2fr_auto]"
          >
            <div>
              <label className={labelClass}>機種名</label>
              <input
                name="pick_machineType"
                type="text"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>評価</label>
              <input
                name="pick_rating"
                type="text"
                placeholder="☆◎◯▲"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>参照元</label>
              <input
                name="pick_source"
                type="text"
                placeholder="みんパチ"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>メモ（任意）</label>
              <input name="pick_memo" type="text" className={inputClass} />
            </div>
            <button
              type="button"
              onClick={() =>
                setPickRows((rows) => rows.filter((r) => r !== key))
              }
              className="mt-6 text-sm text-slate-400 hover:text-red-600"
            >
              削除
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => setPickRows((rows) => [...rows, nextRowKey()])}
          className="text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          ＋ おすすめ機種を追加
        </button>
      </section>

      <section className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
          <input
            type="checkbox"
            name="isEventDay"
            checked={isEventDay}
            onChange={(e) => setIsEventDay(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300"
          />
          イベント日
        </label>
        {isEventDay && (
          <input
            name="eventLabel"
            type="text"
            placeholder="イベント名（任意。例: 5のつく日）"
            className={`${inputClass} max-w-sm`}
          />
        )}
      </section>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 disabled:opacity-50"
        >
          {pending ? "保存中…" : "保存する"}
        </button>
        <Link
          href="/trends"
          className="text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          キャンセル
        </Link>
      </div>
    </form>
  );
}
