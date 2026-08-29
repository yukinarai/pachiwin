# pachiwin — パチンコ収支管理

パチンコ・パチスロの収支を記録して分析する個人用 Web アプリ。

- **フレームワーク**: Next.js 15 (App Router) + TypeScript
- **スタイリング**: Tailwind CSS v4
- **DB**: Neon (Serverless Postgres) + Prisma
- **グラフ**: Recharts
- **ローカル開発**: Docker Compose
- **デプロイ**: Vercel

## 機能

- 収支記録の登録・編集・削除（来店日 / 店舗 / 機種 / 種別 / 投資 / 回収 / メモ）
- ダッシュボード（累計収支・勝率・回収率、月別/累計推移、機種別・店舗別収支）
- 一覧のフィルタ・検索（期間 / 店舗 / 機種 / 種別 / キーワード）
- CSV エクスポート（BOM 付き UTF-8、Excel でそのまま開ける）

---

## 1. Neon のセットアップ

1. [Neon](https://neon.tech) でアカウント作成 → 新規プロジェクト作成。
2. リージョンは **AWS `ap-southeast-1`（シンガポール）** を選択（日本から最短）。
3. ダッシュボードの **Connection string** から 2 種類の接続文字列を取得:
   - **Pooled connection**（ホスト名に `-pooler` を含む）→ `DATABASE_URL`
   - **Direct connection**（`-pooler` なし）→ `DIRECT_URL`
4. `.env.example` を `.env` にコピーして両方を貼り付け。

```bash
cp .env.example .env
# .env を編集して DATABASE_URL / DIRECT_URL を設定
```

> ローカルと本番は同じ Neon DB を共有します。ローカルでの破壊的操作
> （`prisma migrate reset` 等）は本番データにも影響するので注意してください。

## 2. ローカル開発（Docker Compose）

Docker（Docker Desktop / Rancher Desktop など）を起動した状態で:

```bash
# コンテナをビルドして起動（http://localhost:3939）
docker compose up --build

# 別ターミナルで初回マイグレーション（テーブル作成）
docker compose exec web npm run db:migrate

# （任意）サンプルデータを投入 ※空のときのみ投入される
docker compose exec web npm run db:seed
```

ブラウザで http://localhost:3939 を開く。ソースは bind-mount され、保存すると自動リロードされます。

> ポート 3939 が他と被る場合は `.env` に `WEB_PORT=任意の番号` を追加してください
> （コンテナ内部は 3000 のまま、ホスト側ポートだけ変わります）。

### よく使うコマンド

```bash
docker compose exec web npm run db:studio   # Prisma Studio (DB を GUI で確認)
docker compose exec web npm run lint        # ESLint
docker compose down                         # 停止
```

## 3. Vercel へデプロイ

1. このリポジトリを GitHub に push。
2. [Vercel](https://vercel.com) で New Project → リポジトリを import。
3. Vercel の **Storage / Integrations** から **Neon** を接続（または手動で環境変数を設定）:
   - `DATABASE_URL`（pooled）
   - `DIRECT_URL`（direct）
   - `BASIC_AUTH_USER` / `BASIC_AUTH_PASSWORD`（後述のBasic認証用）
4. デプロイ。`build` スクリプトが `prisma generate && prisma migrate deploy && next build` を実行し、
   マイグレーションが本番 DB に自動適用されます。

> Vercel の関数リージョンはデフォルトのままで構いません（DB がシンガポールのため）。

## 4. アクセス保護（Basic認証）

`src/middleware.ts` で全ルートにHTTP Basic認証をかけている。ユーザー名・パスワードは
`BASIC_AUTH_USER` / `BASIC_AUTH_PASSWORD` の環境変数で管理し、ローカルの `.env` と
Vercelの環境変数の両方に設定が必要（片方でも未設定だと常に401を返す＝フェイルクローズ）。

---

## データモデル

`prisma/schema.prisma` の `Record` モデル 1 つ。`profit` は `payout - investment` を保存時に計算。
将来複数ユーザー対応する場合は `userId` を追加するだけで拡張できます。

## 補足

- 認証なし（個人利用・URL 非公開前提）。必要になれば middleware で簡易 Basic 認証を追加可能。
- タイムゾーンは JST（Asia/Tokyo）固定で日付・月次集計を処理。
