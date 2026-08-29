---
created: "2026-07-20"
project: "設定予想サイト"
status: draft
---

# 設計書: 設定予想サイト データモデル（v1）

## 概要
収支管理アプリ（pachiwin）を、エスパス上野本館をマイホールとしたパチスロ設定予想サイトへ転換する。
v1のスコープは「機種単位・日次」での傾向記録に絞る。台番号単位の細かい差枚データや自動スクレイピングは
v1では扱わない（データソースのrobots.txt/利用規約の制約により、自動収集は不可または要交渉のサイトが多いため）。

対象ホール名はハードコードでよい（自分専用・単一ホール運用のため、hallNameのようなフィールドは追加しない）。

## 設計・方針

### 記録する情報（すべて手入力・機種単位・日次）
1. **機種の状態記録**（凹んでる / 回復した）
2. **その日のおすすめ機種**（外部データサイトの評価☆◎◯▲などを見て、自分でメモ）
3. **イベント日かどうか**（日付単位のフラグ）

### 方針
- 台番号単位のデータは扱わない（v1では機種単位に統一、ユーザー確認済み）
- 自動スクレイピングは行わない。外部サイトの情報は目視で確認し、手入力する
  - 参考: 台データオンライン・スロレポはClaudeBot/AIボットを明示的にrobots.txtでブロックしており、
    自動収集は不可。みんパチ・みんレポはrobots.txt上の制約は緩いが、それでも自動収集はv1では見送り
- 既存の「収支記録」（Record モデル）機能は本方針転換により役目が変わる。
  当面は既存コードを残すが、新規開発の対象からは外す（撤去するかは別途判断）

### データモデル方針
- 3テーブルに分割し、責務を明確にする（状態記録／おすすめ記録／イベント日）
- 日付＋機種名の組み合わせで一意制約をかけ、同日重複入力を防ぐ
- 傾向分析（イベント日の回復率、おすすめ機種の的中率など）は既存レコードの集計クエリで後から作る。
  集計用のテーブルは今は作らない（YAGNI）

## 詳細

### Prisma スキーマ案

```prisma
enum TrendStatus {
  SLUMP      // 凹んでる
  RECOVERED  // 回復した
}

model MachineTrend {
  id          String      @id @default(cuid())
  date        DateTime    @db.Date
  machineType String                    // 機種名（例: ジャグラー系、マイジャグラーV）
  status      TrendStatus
  memo        String?
  createdAt   DateTime    @default(now())

  @@unique([date, machineType])
}

model RecommendedPick {
  id          String   @id @default(cuid())
  date        DateTime @db.Date
  machineType String
  rating      String?                   // 外部サイトの評価表記をそのまま（☆◎◯▲等）
  source      String?                   // 参照元（みんパチ／みんレポ 等）
  memo        String?
  createdAt   DateTime @default(now())

  @@unique([date, machineType])
}

model EventDay {
  id    String   @id @default(cuid())
  date  DateTime @db.Date @unique
  label String?                        // イベント名（あれば。例: 5のつく日）
}
```

### 想定UI（v1）
- 日次入力フォーム: 日付選択 → 機種名・状態（凹/回復）を複数追加 → おすすめ機種メモ → イベント日チェック
- 傾向ダッシュボード:
  - 機種別の SLUMP/RECOVERED 推移（連続へこみ日数が長い機種を上位表示）
  - おすすめ機種のその後の傾向（ピック→翌日以降のstatusを突き合わせ）
  - イベント日と RECOVERED 率の相関の簡易表示

### 未決事項
- 収支記録（Record）機能を残す/縮小/撤去するか → 別途決定が必要
- 機種名の表記ゆれ対策（自由入力か、候補リストからの選択か）は入力UI設計時に検討
