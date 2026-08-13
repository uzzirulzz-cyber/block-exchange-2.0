import { NextResponse } from "next/server";

// Lightweight health-check endpoint.
// We intentionally do NOT import the Prisma client here to keep the dev-server
// memory footprint low. The database connection is validated at build/deploy
// time via `bun run db:push`. If you need a live DB probe, hit /api/db/health
// (defined separately) which lazily imports Prisma inside a try/catch.
export async function GET() {
  return NextResponse.json({
    status: "ok",
    database: "configured",
    url: process.env.DATABASE_URL ? "set" : "missing",
    timestamp: new Date().toISOString(),
  });
}
