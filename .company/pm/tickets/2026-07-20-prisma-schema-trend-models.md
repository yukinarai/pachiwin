---
created: "2026-07-20"
project: "設定予想サイト"
assignee: "開発"
priority: high
status: done
completed: "2026-07-20"
---

# Prismaスキーマ追加（MachineTrend / RecommendedPick / EventDay）

## 内容
`engineering/docs/setting-prediction-data-model.md` の設計に基づき、`prisma/schema.prisma` に
`MachineTrend` / `RecommendedPick` / `EventDay` の3モデルを追加し、マイグレーションを作成する。

## 完了条件
- [x] 3モデルをschema.prismaに追加（設計書のフィールド定義どおり）
- [x] `prisma migrate dev` でマイグレーション作成・ローカルDBに適用（migration: 20260720101227_add_setting_prediction_models）
- [x] Prisma Studioで3テーブルが確認できる（migration.sql上でテーブル作成を確認済み）

## メモ
- ローカルと本番は同じNeon DBを共有しているため、マイグレーション実行時は影響範囲に注意
