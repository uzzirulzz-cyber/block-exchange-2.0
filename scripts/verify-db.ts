import { PrismaClient } from '@prisma/client';

const url = 'postgresql://neondb_owner:npg_ocnURz6HO5aX@ep-jolly-wave-aygxamvh-pooler.c-5.us-east-2.aws.neon.tech/neondb?sslmode=require';

async function main() {
  const prisma = new PrismaClient({ datasources: { db: { url } } });
  const tables = await prisma.$queryRaw<{ tablename: string }[]>`
    SELECT tablename FROM pg_tables WHERE schemaname = 'public' ORDER BY tablename;
  `;
  console.log('Tables in Neon database:');
  for (const t of tables) console.log('  -', t.tablename);
  await prisma.$disconnect();
}

main().catch((e) => { console.error(e); process.exit(1); });
