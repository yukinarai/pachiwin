"use client";

type DeleteAction = () => Promise<void>;

export function DeleteButton({ action }: { action: DeleteAction }) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm("この記録を削除しますか？")) {
          e.preventDefault();
        }
      }}
    >
      <button
        type="submit"
        className="rounded-md border border-red-300 px-3 py-1.5 text-sm font-semibold text-red-600 hover:bg-red-50"
      >
        削除
      </button>
    </form>
  );
}
