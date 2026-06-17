import { NextRequest } from "next/server";
import { prisma } from "@/lib/db";
import { buildWhere, parseFilters } from "@/lib/records";
import { recordsToCsv } from "@/lib/csv";
import { isDbConnectionError } from "@/lib/db-error";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const params: Record<string, string> = {};
  request.nextUrl.searchParams.forEach((value, key) => {
    params[key] = value;
  });

  const filters = parseFilters(params);
  let records;
  try {
    records = await prisma.record.findMany({
      where: buildWhere(filters),
      orderBy: { playedAt: "desc" },
    });
  } catch (e) {
    if (isDbConnectionError(e)) {
      return new Response(
        "データベース（Neon）に接続できませんでした。.env の接続設定を確認してください。",
        { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } },
      );
    }
    throw e;
  }

  const csv = recordsToCsv(records);
  const filename = `pachiwin-${formatDate(new Date())}.csv`;

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
