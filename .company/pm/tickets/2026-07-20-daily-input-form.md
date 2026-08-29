---
created: "2026-07-20"
project: "設定予想サイト"
assignee: "開発"
priority: high
status: done
completed: "2026-07-20"
---

# 日次記録の入力フォーム実装

## 内容
日付を選んで、機種ごとの状態（凹んでる／回復した）、おすすめ機種メモ、イベント日フラグを
まとめて入力できるフォームを作る。

## 完了条件
- [x] 日付選択
- [x] 機種名＋状態（SLUMP/RECOVERED）を複数行追加できるUI
- [x] おすすめ機種（機種名・評価・参照元）の入力
- [x] イベント日チェックボックス
- [x] 同日・同機種の重複入力はエラーにする（DBのunique制約に準拠。P2002を検知して専用メッセージ）

## メモ
- 前提チケット: tickets/2026-07-20-prisma-schema-trend-models.md
- 機種名の表記ゆれ対策（自由入力か候補選択か）は今回は自由入力のまま。表記ゆれが問題になったら要対応
- 実装: src/app/trends/actions.ts, src/components/TrendForm.tsx, src/app/trends/new/page.tsx, src/app/trends/page.tsx（一覧は次の「傾向ダッシュボード」チケットの土台として簡易版を先行実装）
- 動作確認: tsc/lint通過、/trends・/trends/newの表示確認、Prisma経由のDB書き込み確認済み
