-- CreateEnum
CREATE TYPE "TrendStatus" AS ENUM ('SLUMP', 'RECOVERED');

-- CreateTable
CREATE TABLE "MachineTrend" (
    "id" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "machineType" TEXT NOT NULL,
    "status" "TrendStatus" NOT NULL,
    "memo" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "MachineTrend_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RecommendedPick" (
    "id" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "machineType" TEXT NOT NULL,
    "rating" TEXT,
    "source" TEXT,
    "memo" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RecommendedPick_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EventDay" (
    "id" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "label" TEXT,

    CONSTRAINT "EventDay_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "MachineTrend_date_machineType_key" ON "MachineTrend"("date", "machineType");

-- CreateIndex
CREATE UNIQUE INDEX "RecommendedPick_date_machineType_key" ON "RecommendedPick"("date", "machineType");

-- CreateIndex
CREATE UNIQUE INDEX "EventDay_date_key" ON "EventDay"("date");
