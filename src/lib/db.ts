import { PrismaClient } from '@prisma/client';

// Prisma reads DATABASE_URL from the environment automatically.
// Next.js loads `.env` at boot; the sandbox shell may also export DATABASE_URL.
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db;
