---
date: "2026-08-29"
type: decisions
---

# 意思決定ログ - 2026-08-29

## 決定事項

### 【重大】本番サイトが認証なしで公開され続けていたことが判明
- **背景**: 「本番サイトも反映済み？」という確認から、Vercel連携（GitHub App経由の自動デプロイ）の存在に気づいた。
  それまで「Vercel未デプロイ」と誤認していたが、実際は2026-06-17の初回pushから毎回自動デプロイされていた。
- **判明した事実**:
  - 本番URL: https://pachiwin.vercel.app （推測しやすいURL）
  - Vercel側の保護（Deployment Protection）はかかっておらず、誰でもアクセス可能
  - アプリ側のBasic認証（v1.0公開 #1）も未実装のまま
  - 約2ヶ月半（6/17〜8/29）、収支データ・傾向記録が認証なしで外部から閲覧・登録・編集・削除できる状態だった
  - 本日入力したL東京喰種の16件のMachineTrendも即座に本番へ反映されていることを確認済み
- **対応**: 次回セッションで最優先（v1.0公開 #1 Basic認証、または即時対応としてVercelのDeployment Protectionを暫定で有効化）
- **フォローアップ**:
  - [ ] 次回、Basic認証（middleware）を最優先で実装する
  - [ ] 緊急度が高ければ、実装前の暫定策としてVercel側のDeployment Protection（Vercel Authentication）を有効化することも検討
  - [ ] tickets/2026-06-17-basic-auth-middleware.md を最優先チケットとして扱う
