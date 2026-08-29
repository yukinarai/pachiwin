"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Prisma, TrendStatus } from "@prisma/client";
import { prisma } from "@/lib/db";
import { isDbConnectionError } from "@/lib/db-error";

export type FormState = { error?: string };

const DB_ERROR_MESSAGE =
  "データベース（Neon）に接続できませんでした。.env の接続設定を確認してください。";

function parseDate(raw: string): Date {
  // Interpret the date input as JST noon to avoid timezone day-shifts.
  return new Date(`${raw}T12:00:00+09:00`);
}

export async function saveDailyLog(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const dateRaw = String(formData.get("date") ?? "").trim();
  if (!dateRaw) return { error: "日付を入力してください。" };
  const date = parseDate(dateRaw);

  const trendMachineTypes = formData.getAll("trend_machineType").map(String);
  const trendStatuses = formData.getAll("trend_status").map(String);
  const trendMemos = formData.getAll("trend_memo").map(String);

  const trends = trendMachineTypes
    .map((machineType, i) => ({
      machineType: machineType.trim(),
      status: trendStatuses[i],
      memo: trendMemos[i]?.trim() || null,
    }))
    .filter((t) => t.machineType);

  for (const t of trends) {
    if (t.status !== TrendStatus.SLUMP && t.status !== TrendStatus.RECOVERED) {
      return { error: "機種の状態が不正です。" };
    }
  }

  const pickMachineTypes = formData.getAll("pick_machineType").map(String);
  const pickRatings = formData.getAll("pick_rating").map(String);
  const pickSources = formData.getAll("pick_source").map(String);
  const pickMemos = formData.getAll("pick_memo").map(String);

  const picks = pickMachineTypes
    .map((machineType, i) => ({
      machineType: machineType.trim(),
      rating: pickRatings[i]?.trim() || null,
      source: pickSources[i]?.trim() || null,
      memo: pickMemos[i]?.trim() || null,
    }))
    .filter((p) => p.machineType);

  const isEventDay = formData.get("isEventDay") === "on";
  const eventLabel = String(formData.get("eventLabel") ?? "").trim();

  if (trends.length === 0 && picks.length === 0 && !isEventDay) {
    return {
      error: "機種の状態・おすすめ機種・イベント日のいずれかを入力してください。",
    };
  }

  try {
    await prisma.$transaction(async (tx) => {
      if (trends.length > 0) {
        await tx.machineTrend.createMany({
          data: trends.map((t) => ({
            date,
            machineType: t.machineType,
            status: t.status as TrendStatus,
            memo: t.memo,
          })),
        });
      }
      if (picks.length > 0) {
        await tx.recommendedPick.createMany({
          data: picks.map((p) => ({
            date,
            machineType: p.machineType,
            rating: p.rating,
            source: p.source,
            memo: p.memo,
          })),
        });
      }
      if (isEventDay) {
        await tx.eventDay.upsert({
          where: { date },
          update: { label: eventLabel || null },
          create: { date, label: eventLabel || null },
        });
      }
    });
  } catch (e) {
    if (isDbConnectionError(e)) return { error: DB_ERROR_MESSAGE };
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
      return { error: "同じ日付・機種の組み合わせが既に登録されています。" };
    }
    throw e;
  }

  revalidatePath("/trends");
  redirect("/trends");
}
