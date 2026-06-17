import { notFound } from "next/navigation";
import { deleteRecord, updateRecord } from "../../actions";
import { RecordForm } from "@/components/RecordForm";
import { DeleteButton } from "@/components/DeleteButton";
import { DbConnectionError } from "@/components/DbConnectionError";
import { isDbConnectionError } from "@/lib/db-error";
import { prisma } from "@/lib/db";
import { toDateInputValue } from "@/lib/utils";

export default async function EditRecordPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let record;
  try {
    record = await prisma.record.findUnique({ where: { id } });
  } catch (e) {
    if (isDbConnectionError(e)) return <DbConnectionError />;
    throw e;
  }
  if (!record) notFound();

  const updateAction = updateRecord.bind(null, id);
  const deleteAction = deleteRecord.bind(null, id);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-bold text-slate-900">記録を編集</h1>
        <DeleteButton action={deleteAction} />
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-6">
        <RecordForm
          action={updateAction}
          submitLabel="更新する"
          defaultValues={{
            playedAt: toDateInputValue(record.playedAt),
            storeName: record.storeName,
            machineName: record.machineName,
            gameType: record.gameType,
            investment: record.investment,
            payout: record.payout,
            memo: record.memo ?? "",
          }}
        />
      </div>
    </div>
  );
}
