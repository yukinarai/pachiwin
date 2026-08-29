---
created: "2026-06-17"
project: "設定予想サイト"
assignee: "開発"
priority: low
status: on-hold
---

> **2026-07-20**: プロダクト方針転換（収支記録 → 設定予想サイトへ全面移行）により保留。
> 収支記録機能（Record関連）を残す/縮小/撤去するかが決まってから要否を再判断する。

# deleteRecord の DB接続エラーガード修正

## 内容
`src/app/records/actions.ts` の `deleteRecord` には、create/update にある
`isDbConnectionError` のガードがない。DB接続失敗時に未処理例外になる。
create/update と同様の扱いに揃える。

## 完了条件
- [ ] deleteRecord で DB接続エラーをハンドリング
- [ ] create/update とエラー体験が一致

## メモ
- 小さい修正だが整合性の穴。auth/deploy のついでに対応推奨。
