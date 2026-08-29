import { saveDailyLog } from "../actions";
import { TrendForm } from "@/components/TrendForm";
import { toDateInputValue } from "@/lib/utils";

export default function NewTrendPage() {
  return (
    <div>
      <h1 className="mb-6 text-xl font-bold text-slate-900">日次記録</h1>
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <TrendForm
          action={saveDailyLog}
          defaultDate={toDateInputValue(new Date())}
        />
      </div>
    </div>
  );
}
