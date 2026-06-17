/**
 * Friendly placeholder shown when the app cannot reach / is not configured
 * for the Neon database. Rendered instead of crashing with a raw stack trace.
 */
export function DbConnectionError() {
  return (
    <div className="rounded-lg border border-amber-300 bg-amber-50 p-6">
      <div className="flex items-start gap-3">
        <span className="text-2xl leading-none">⚠️</span>
        <div className="space-y-3">
          <div>
            <h2 className="text-base font-bold text-amber-900">
              データベース（Neon）に接続できません
            </h2>
            <p className="mt-1 text-sm text-amber-800">
              接続情報が未設定か、Neon
              に到達できていません。以下を確認してください。
            </p>
          </div>

          <ol className="list-decimal space-y-1 pl-5 text-sm text-amber-900">
            <li>
              プロジェクト直下に <code className="rounded bg-amber-100 px-1">.env</code>{" "}
              を作成（
              <code className="rounded bg-amber-100 px-1">.env.example</code>{" "}
              をコピー）。
            </li>
            <li>
              Neon の接続文字列を設定:
              <code className="rounded bg-amber-100 px-1">DATABASE_URL</code>
              （<code className="rounded bg-amber-100 px-1">-pooler</code> あり）と
              <code className="rounded bg-amber-100 px-1">DIRECT_URL</code>
              （なし）。
            </li>
            <li>
              反映 &amp; テーブル作成:
              <pre className="mt-1 overflow-x-auto rounded bg-amber-900/90 p-2 text-xs text-amber-50">
                {`docker compose restart web
docker compose exec web npm run db:migrate`}
              </pre>
            </li>
          </ol>

          <p className="text-xs text-amber-700">
            セットアップ済みでこの表示が出る場合は、Neon
            の接続文字列が正しいか・プロジェクトが起動中（無操作で自動サスペンドする場合あり）かを確認してください。
          </p>
        </div>
      </div>
    </div>
  );
}
