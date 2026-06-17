---
created: "2026-06-17"
project: "v1.0公開"
assignee: "開発"
priority: high
status: open
---

# Vercel本番デプロイ＆Neon接続確認

## 内容
GitHub に push → Vercel に import → Neon の `DATABASE_URL` / `DIRECT_URL` を設定し、
本番ビルド（`prisma generate && prisma migrate deploy && next build`）が通ることを確認する。

## 完了条件
- [ ] Vercel プロジェクト作成・リポジトリ連携
- [ ] 環境変数（DATABASE_URL / DIRECT_URL / Basic認証情報）設定
- [ ] migrate deploy が本番DBに適用される
- [ ] 本番URLで記録の登録・閲覧・CSV出力が動作
- [ ] エラー画面（DbConnectionError）が出ないこと

## メモ
- ローカルと本番は同じNeon DBを共有している点に注意（README記載）。
