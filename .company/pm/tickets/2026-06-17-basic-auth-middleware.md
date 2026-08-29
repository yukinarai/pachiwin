---
created: "2026-06-17"
project: "設定予想サイト"
assignee: "開発"
priority: high
status: done
completed: "2026-08-29"
---

> **2026-07-20**: プロダクト方針転換により `設定予想サイト` プロジェクトに引き継ぎ。
> 内容は変わらず、公開ブロッカーとして継続。

# Basic認証（middleware）でアクセス保護

## 内容
`src/middleware.ts` を追加し、HTTP Basic 認証で全ルートを保護する。
ユーザー名・パスワードは環境変数（例: `BASIC_AUTH_USER` / `BASIC_AUTH_PASSWORD`）で管理。
これが公開のブロッカー。URLが漏れても他人が閲覧・編集・削除できないようにする。

## 完了条件
- [x] 未認証アクセスで 401 を返す
- [x] 正しい認証情報でアプリ全体が使える
- [x] 認証情報は環境変数化（.env.example にも追記）
- [x] Vercel の環境変数にも設定
- [x] README に認証の説明を追記

## メモ
- Next.js 15 App Router の middleware で実装。静的アセットの除外に注意。
- 実装: src/middleware.ts（BASIC_AUTH_USER/PASSWORD未設定時はフェイルクローズ）
- 動作確認: ローカル・本番（https://pachiwin.vercel.app）双方でcurlにより
  未認証→401、誤ったパスワード→401、正しい認証情報→200 を確認済み
- 経緯: 2026-08-29に本番が6/17から無防備公開されていたことが判明し、最優先で対応
  （detail: secretary/notes/2026-08-29-decisions.md）
