---
created: "2026-07-20"
project: "設定予想サイト"
assignee: "開発"
priority: normal
status: open
---

# 傾向ダッシュボード実装

## 内容
記録したデータから傾向を振り返れるダッシュボードを作る。

## 完了条件
- [ ] 機種別のSLUMP/RECOVERED推移表示（連続へこみ日数が長い機種を上位表示）
- [ ] おすすめ機種のその後の傾向（ピックした翌日以降のstatusを突き合わせ）
- [ ] イベント日とRECOVERED率の相関の簡易表示

## メモ
- 前提チケット: tickets/2026-07-20-prisma-schema-trend-models.md, tickets/2026-07-20-daily-input-form.md
- v1はシンプルな集計表示で十分。グラフ化は必要になったら検討
