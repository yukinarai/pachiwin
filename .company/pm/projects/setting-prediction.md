---
created: "2026-07-20"
project: "設定予想サイト"
status: in-progress
tags: [pivot, slot-prediction]
---

# プロジェクト: パチスロ設定予想サイト（エスパス上野本館）

## 概要
pachiwin を、エスパス上野本館をマイホールとした「設定予想・傾向記録サイト」に転換する。
収支管理アプリ（v1.0公開プロジェクト、アーカイブ済み: projects/v1-release.md）からの方針転換。

## ゴール
- 自分専用・非公開のまま運用（公開範囲は変更なし。6/17決定のゴールAを継続）
- 機種単位・日次で「凹んでる／回復した」を記録できる
- 外部データサイトのおすすめ機種評価とイベント日を記録し、後から傾向を振り返れる
- v1では自動スクレイピングは行わない（手入力ベース）

## スコープ外（v1）
- 台番号単位の詳細データ
- 外部サイトの自動スクレイピング（robots.txt制約・利用規約リスクのため）
- 収支記録機能の扱い（残す/縮小/撤去）の最終決定

## マイルストーン
| # | マイルストーン | 期限 | 状態 |
|---|-------------|------|------|
| 1 | データモデル設計（機種単位） | - | 完了（engineering/docs/setting-prediction-data-model.md） |
| 2 | Prismaスキーマ追加・マイグレーション | - | 未着手 |
| 3 | 日次記録の入力フォーム実装 | - | 未着手 |
| 4 | 傾向ダッシュボード実装 | - | 完了（2026-08-29） |
| 5 | Basic認証・Vercel本番デプロイ（引き継ぎ） | - | **一部判明**: Vercel本番デプロイは6/17から既に自動稼働中（GitHub連携）。Basic認証が無いため認証なしで公開され続けている状態。次回最優先で対応（詳細: secretary/notes/2026-08-29-decisions.md） |

## チケット
- tickets/2026-07-20-prisma-schema-trend-models.md
- tickets/2026-07-20-daily-input-form.md
- tickets/2026-07-20-trend-dashboard.md
- tickets/2026-06-17-basic-auth-middleware.md（引き継ぎ）
- tickets/2026-06-17-vercel-production-deploy.md（引き継ぎ）

## 保留チケット（旧プロジェクトから）
- tickets/2026-06-17-delete-record-error-guard.md（収支記録機能の扱い決定待ち）
- tickets/2026-06-17-core-logic-tests.md（同上）

## 関連部署
- 開発（engineering）: データモデル設計・実装
- 秘書室: 進捗・リマインド

## メモ
- 意思決定の経緯は secretary/notes/2026-07-20-decisions.md 参照
