"use client";

import { useActionState } from "react";
import Link from "next/link";
import type { FormState } from "@/app/records/actions";

type Action = (prev: FormState, formData: FormData) => Promise<FormState>;

export type RecordFormValues = {
  playedAt: string; // YYYY-MM-DD
  storeName: string;
  machineName: string;
  gameType: "PACHINKO" | "SLOT";
  investment: number | "";
  payout: number | "";
  memo: string;
};

const inputClass =
  "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:border-slate-500 focus:outline-none";
const labelClass = "block text-sm font-medium text-slate-700 mb-1";

export function RecordForm({
  action,
  defaultValues,
  submitLabel,
}: {
  action: Action;
  defaultValues: RecordFormValues;
  submitLabel: string;
}) {
  const [state, formAction, pending] = useActionState<FormState, FormData>(
    action,
    {},
  );

  return (
    <form action={formAction} className="space-y-4">
      {state.error && (
        <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
          {state.error}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="playedAt">
            来店日
          </label>
          <input
            id="playedAt"
            name="playedAt"
            type="date"
            required
            defaultValue={defaultValues.playedAt}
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
            defaultValue={defaultValues.gameType}
            className={inputClass}
          >
            <option value="PACHINKO">パチンコ</option>
            <option value="SLOT">パチスロ</option>
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="storeName">
            店舗名
          </label>
          <input
            id="storeName"
            name="storeName"
            type="text"
            required
            defaultValue={defaultValues.storeName}
            placeholder="マルハン梅田"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="machineName">
            機種名
          </label>
          <input
            id="machineName"
            name="machineName"
            type="text"
            required
            defaultValue={defaultValues.machineName}
            placeholder="e Re:ゼロ"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="investment">
            投資額（円）
          </label>
          <input
            id="investment"
            name="investment"
            type="number"
            min="0"
            step="100"
            required
            defaultValue={defaultValues.investment}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="payout">
            回収額（円）
          </label>
          <input
            id="payout"
            name="payout"
            type="number"
            min="0"
            step="100"
            required
            defaultValue={defaultValues.payout}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="memo">
          メモ（任意）
        </label>
        <textarea
          id="memo"
          name="memo"
          rows={2}
          defaultValue={defaultValues.memo}
          className={inputClass}
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 disabled:opacity-50"
        >
          {pending ? "保存中…" : submitLabel}
        </button>
        <Link
          href="/records"
          className="text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          キャンセル
        </Link>
      </div>
    </form>
  );
}
