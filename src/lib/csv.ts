import { formatDate, gameTypeLabel } from "./utils";

export type CsvRecord = {
  playedAt: Date;
  storeName: string;
  machineName: string;
  gameType: "PACHINKO" | "SLOT";
  investment: number;
  payout: number;
  profit: number;
  memo: string | null;
};

const HEADER = [
  "来店日",
  "店舗",
  "機種",
  "種別",
  "投資額",
  "回収額",
  "収支",
  "メモ",
];

function escapeCell(value: string): string {
  if (/[",\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

/** Build a UTF-8 (BOM-prefixed) CSV string so Excel opens it without mojibake. */
export function recordsToCsv(records: CsvRecord[]): string {
  const lines = [HEADER];
  for (const r of records) {
    lines.push([
      formatDate(r.playedAt),
      r.storeName,
      r.machineName,
      gameTypeLabel(r.gameType),
      String(r.investment),
      String(r.payout),
      String(r.profit),
      r.memo ?? "",
    ]);
  }
  const body = lines.map((row) => row.map(escapeCell).join(",")).join("\r\n");
  return `﻿${body}`;
}
