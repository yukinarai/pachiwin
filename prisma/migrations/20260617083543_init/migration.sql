-- CreateEnum
CREATE TYPE "GameType" AS ENUM ('PACHINKO', 'SLOT');

-- CreateTable
CREATE TABLE "Record" (
    "id" TEXT NOT NULL,
    "playedAt" TIMESTAMP(3) NOT NULL,
    "storeName" TEXT NOT NULL,
    "machineName" TEXT NOT NULL,
    "gameType" "GameType" NOT NULL DEFAULT 'PACHINKO',
    "investment" INTEGER NOT NULL,
    "payout" INTEGER NOT NULL,
    "profit" INTEGER NOT NULL,
    "memo" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Record_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Record_playedAt_idx" ON "Record"("playedAt");

-- CreateIndex
CREATE INDEX "Record_storeName_idx" ON "Record"("storeName");

-- CreateIndex
CREATE INDEX "Record_machineName_idx" ON "Record"("machineName");
