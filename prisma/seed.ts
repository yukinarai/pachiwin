import { PrismaClient, GameType } from "@prisma/client";

const prisma = new PrismaClient();

// Idempotent seed: only inserts sample data when the table is empty,
// so re-running it (or running against the shared DB) never duplicates
// or destroys existing records.
async function main() {
  const existing = await prisma.record.count();
  if (existing > 0) {
    console.log(`Seed skipped: ${existing} record(s) already present.`);
    return;
  }

  const stores = ["マルハン梅田", "PIA難波", "エスパス上野"];
  const pachinko = ["e Re:ゼロ", "e 北斗の拳", "P大海物語5"];
  const slot = ["スマスロ モンキーターン", "L ゴジラ対エヴァ", "L 戦国乙女4"];

  const rows = Array.from({ length: 24 }).map((_, i) => {
    const isSlot = i % 2 === 0;
    const investment = (Math.floor(Math.random() * 8) + 1) * 5000; // 5k–40k
    const payout = Math.floor(Math.random() * 60000); // 0–60k
    // Spread across the last ~6 months.
    const playedAt = new Date();
    playedAt.setDate(playedAt.getDate() - i * 7);
    return {
      playedAt,
      storeName: stores[i % stores.length],
      machineName: isSlot
        ? slot[i % slot.length]
        : pachinko[i % pachinko.length],
      gameType: isSlot ? GameType.SLOT : GameType.PACHINKO,
      investment,
      payout,
      profit: payout - investment,
      memo: null,
    };
  });

  await prisma.record.createMany({ data: rows });
  console.log(`Seeded ${rows.length} sample records.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
