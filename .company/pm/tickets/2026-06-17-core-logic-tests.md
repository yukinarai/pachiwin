---
created: "2026-06-17"
project: "v1.0公開"
assignee: "開発"
priority: normal
status: open
---

# 主要ロジックに最小テスト

## 内容
壊れたら気づけるよう、計算系の純粋ロジックにユニットテストを入れる。
対象は `src/lib/aggregate.ts`（集計：累計収支・勝率・回収率・月別/機種別）と
`src/lib/csv.ts`（CSV生成・BOM・エスケープ）。Vitest を想定。

## 完了条件
- [ ] テストランナー導入（vitest など）
- [ ] aggregate.ts の主要関数にテスト
- [ ] csv.ts のテスト（BOM付きUTF-8・カンマ/改行エスケープ）
- [ ] `npm test` で実行できる

## メモ
- UIテストまでは不要。純粋関数に絞って費用対効果を高く。
