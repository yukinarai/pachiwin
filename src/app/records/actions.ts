"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { GameType } from "@prisma/client";
import { prisma } from "@/lib/db";
import { isDbConnectionError } from "@/lib/db-error";

export type FormState = { error?: string };

const DB_ERROR_MESSAGE =
  "データベース（Neon）に接続できませんでした。.env の接続設定を確認してください。";

function parseForm(formData: FormData) {
  const playedAtRaw = String(formData.get("playedAt") ?? "").trim();
  const storeName = String(formData.get("storeName") ?? "").trim();
  const machineName = String(formData.get("machineName") ?? "").trim();
  const gameTypeRaw = String(formData.get("gameType") ?? "PACHINKO");
  const investment = Number(formData.get("investment"));
  const payout = Number(formData.get("payout"));
  const memo = String(formData.get("memo") ?? "").trim();

  if (!playedAtRaw) throw new Error("来店日を入力してください。");
  if (!storeName) throw new Error("店舗名を入力してください。");
  if (!machineName) throw new Error("機種名を入力してください。");
  if (!Number.isFinite(investment) || investment < 0)
    throw new Error("投資額は0以上の数値で入力してください。");
  if (!Number.isFinite(payout) || payout < 0)
    throw new Error("回収額は0以上の数値で入力してください。");

  const gameType =
    gameTypeRaw === "SLOT" ? GameType.SLOT : GameType.PACHINKO;

  return {
    // Interpret the date input as JST noon to avoid timezone day-shifts.
    playedAt: new Date(`${playedAtRaw}T12:00:00+09:00`),
    storeName,
    machineName,
    gameType,
    investment: Math.round(investment),
    payout: Math.round(payout),
    profit: Math.round(payout) - Math.round(investment),
    memo: memo || null,
  };
}

export async function createRecord(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  let data;
  try {
    data = parseForm(formData);
  } catch (e) {
    return { error: e instanceof Error ? e.message : "入力エラー" };
  }
  try {
    await prisma.record.create({ data });
  } catch (e) {
    if (isDbConnectionError(e)) return { error: DB_ERROR_MESSAGE };
    throw e;
  }
  revalidatePath("/");
  revalidatePath("/records");
  redirect("/records");
}

export async function updateRecord(
  id: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  let data;
  try {
    data = parseForm(formData);
  } catch (e) {
    return { error: e instanceof Error ? e.message : "入力エラー" };
  }
  try {
    await prisma.record.update({ where: { id }, data });
  } catch (e) {
    if (isDbConnectionError(e)) return { error: DB_ERROR_MESSAGE };
    throw e;
  }
  revalidatePath("/");
  revalidatePath("/records");
  redirect("/records");
}

export async function deleteRecord(id: string): Promise<void> {
  await prisma.record.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/records");
  redirect("/records");
}
