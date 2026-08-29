---
created: "2026-06-17"
project: "設定予想サイト"
assignee: "開発"
priority: high
status: open
---

> **2026-07-20**: プロダクト方針転換により `設定予想サイト` プロジェクトに引き継ぎ。
> 内容は変わらず、公開ブロッカーとして継続。

# Basic認証（middleware）でアクセス保護

## 内容
`src/middleware.ts` を追加し、HTTP Basic 認証で全ルートを保護する。
ユーザー名・パスワードは環境変数（例: `BASIC_AUTH_USER` / `BASIC_AUTH_PASSWORD`）で管理。
これが公開のブロッカー。URLが漏れても他人が閲覧・編集・削除できないようにする。

## 完了条件
- [ ] 未認証アクセスで 401 を返す
- [ ] 正しい認証情報でアプリ全体が使える
- [ ] 認証情報は環境変数化（.env.example にも追記）
- [ ] Vercel の環境変数にも設定
- [ ] README に認証の説明を追記

## メモ
- Next.js 15 App Router の middleware で実装。静的アセットの除外に注意。
