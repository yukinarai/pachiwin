---
date: "2026-07-20"
type: learnings
---

# 学び・気づき - 2026-07-20

## パチスロ台データサイトのAIクローラー制限
- 「台データオンライン」（daidata.goraggio.com）と「スロレポ」（slorepo.com）は、robots.txtで
  ClaudeBot・GPTBot等のAIボットを明示的にDisallowしている。スロレポはホール詳細データの
  パス（`/hole/*code/20...`）も全クローラー向けにDisallow。
- 「みんパチ」（minpachi.com）「みんレポ」（min-repo.com）はAIボット向けの制限が緩い
  （wp-admin除外程度）。ただしrobots.txtは最低限のシグナルなので、実際に自動収集する場合は
  各サイトの利用規約も要確認。
- v1では自動スクレイピングをスコープ外とし、手入力ベースの機能にした（詳細:
  pm/projects/setting-prediction.md）。将来スクレイピングを検討する場合はこの制約を再確認する。

## Docker + Prisma: マイグレーション後はコンテナ再起動が必要な場合がある
- `docker compose exec web npx prisma migrate dev` でスキーマ変更・Prisma Client再生成をしても、
  既に起動中のNext.js devサーバー（同一コンテナ内の長時間プロセス）は古いPrisma Clientを
  メモリに保持したままで、新モデル（例: `prisma.machineTrend`）が`undefined`になり500エラーになった。
- 対処: `docker compose restart web` で解消。マイグレーション後に新モデルへアクセスするページで
  500が出たら、まずコンテナ再起動を疑う。
