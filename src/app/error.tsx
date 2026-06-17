"use client";

import { DbConnectionError } from "@/components/DbConnectionError";

const DB_PATTERN =
  /Environment variable not found|DATABASE_URL|DIRECT_URL|Can't reach database server|Authentication failed|PrismaClientInitializationError/i;

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  // If this looks like a database connectivity problem, show the friendly
  // setup guide instead of a generic crash screen.
  if (DB_PATTERN.test(error.message)) {
    return (
      <div className="space-y-4">
        <DbConnectionError />
        <button
          onClick={reset}
          className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          再試行
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-red-200 bg-red-50 p-6">
      <h2 className="text-base font-bold text-red-800">
        エラーが発生しました
      </h2>
      <p className="mt-1 text-sm text-red-700">
        {error.message || "予期しないエラーが発生しました。"}
      </p>
      <button
        onClick={reset}
        className="mt-4 rounded-md border border-red-300 bg-white px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-100"
      >
        再試行
      </button>
    </div>
  );
}
