---
created: "2026-06-17"
project: "v1.0公開"
assignee: "開発"
priority: normal
status: open
---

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
