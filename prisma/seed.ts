import { PrismaClient } from "@prisma/client";
import { DEFAULT_SERVICES } from "../src/lib/default-services";

const prisma = new PrismaClient();

const services = DEFAULT_SERVICES;

async function main() {
  await prisma.setting.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1 },
  });

  const count = await prisma.service.count();
  if (count === 0) {
    await prisma.service.createMany({
      // keywords sudhu search-er jonno, database-e jay na
      data: services.map((s, i) => ({
        name: s.name,
        category: s.category,
        price: s.price,
        unit: s.unit,
        description: s.description,
        sortOrder: i,
      })),
    });
    console.log(`Seed done: ${services.length} services added.`);
  } else {
    console.log("Services already exist, skipped.");
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
