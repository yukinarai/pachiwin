---
created: "2026-07-20"
project: "設定予想サイト"
assignee: "開発"
priority: normal
status: done
completed: "2026-08-29"
---

# 傾向ダッシュボード実装

## 内容
記録したデータから傾向を振り返れるダッシュボードを作る。

## 完了条件
- [x] 機種別のSLUMP/RECOVERED推移表示（連続へこみ日数が長い機種を上位表示）
- [x] おすすめ機種のその後の傾向（ピックした翌日以降のstatusを突き合わせ）
- [x] イベント日とRECOVERED率の相関の簡易表示

## メモ
- 前提チケット: tickets/2026-07-20-prisma-schema-trend-models.md, tickets/2026-07-20-daily-input-form.md
- v1はシンプルな集計表示で十分。グラフ化は必要になったら検討
- 実装: src/lib/trend-analysis.ts（集計ロジック）, src/app/trends/dashboard/page.tsx（画面）
- /trends 一覧ページからダッシュボードへの導線を追加
- 動作確認: tsc/lint通過。集計ロジックはモックデータでの検証スクリプトで期待値と一致することを確認（本番共有DBを汚さないよう、DBへのテストデータ投入はせず）
