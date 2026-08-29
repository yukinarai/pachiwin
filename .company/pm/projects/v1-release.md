---
created: "2026-06-17"
project: "v1.0公開"
status: archived
tags: [release, deploy]
superseded_by: "projects/setting-prediction.md"
archived_date: "2026-07-20"
---

# プロジェクト: v1.0公開（アーカイブ済み）

> **2026-07-20**: プロダクト方針転換（パチスロ設定予想サイトへ）により、本プロジェクトは
> `projects/setting-prediction.md` に引き継がれ。ゴール（自分専用・非公開）は継続だが、
> スコープ（収支記録 → 設定予想）が変わったため新プロジェクトとして管理する。
> Basic認証・Vercelデプロイのチケットはそのまま新プロジェクトに引き継ぎ。
> deleteRecordエラーガード・収支ロジックのテストチケットは、収支記録機能の扱いが
> 決まるまで保留（詳細は各チケット参照）。

## 概要
pachiwin を Vercel 本番環境に上げ、**自分専用に安全に運用**できる状態にする。
README の前提どおり「個人利用・URL非公開」を、URLが漏れても安全なレベルまで引き上げる。

## ゴール
- 本番URLにアクセス保護（認証）がかかっている
- Vercel + Neon で本番が安定稼働している
- 主要ロジックに最低限のテストがあり、壊れたら気づける

## スコープ判断（2026-06-17 決定）
- ゴールは **A: 自分用に安全に本番運用**（他人向けプロダクト化はしない）
- よって `userId` 追加・本格認証・利用規約などは **スコープ外**
- 認証は middleware による Basic 認証で十分

## マイルストーン
| # | マイルストーン | 期限 | 状態 |
|---|-------------|------|------|
| 1 | アクセス保護（Basic認証）導入 | - | 未着手 |
| 2 | Vercel本番デプロイ＆Neon接続確認 | - | 未着手 |
| 3 | deleteRecord のエラーガード修正 | - | 未着手 |
| 4 | 主要ロジック（aggregate/csv）に最小テスト | - | 未着手 |

## チケット
- tickets/2026-06-17-basic-auth-middleware.md
- tickets/2026-06-17-vercel-production-deploy.md
- tickets/2026-06-17-delete-record-error-guard.md
- tickets/2026-06-17-core-logic-tests.md

## 関連部署
- 開発（engineering）: 実装・テスト
- 秘書室: 進捗・リマインド

## メモ
- 認証を入れたら本番URLは自分のみアクセス可になる点に注意（PCのパスワード管理を）
