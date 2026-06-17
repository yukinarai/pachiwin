import { createRecord } from "../actions";
import { RecordForm } from "@/components/RecordForm";
import { toDateInputValue } from "@/lib/utils";

export default function NewRecordPage() {
  return (
    <div>
      <h1 className="mb-6 text-xl font-bold text-slate-900">新規記録</h1>
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <RecordForm
          action={createRecord}
          submitLabel="登録する"
          defaultValues={{
            playedAt: toDateInputValue(new Date()),
            storeName: "",
            machineName: "",
            gameType: "PACHINKO",
            investment: "",
            payout: "",
            memo: "",
          }}
        />
      </div>
    </div>
  );
}
