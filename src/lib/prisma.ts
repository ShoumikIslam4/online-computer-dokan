import { PrismaClient } from "@prisma/client";

// Vercel e Neon connect korle DATABASE_URL charao prefix shoho naam aste pare
// (jemon NEON_DATABASE_URL). Tai sob sombhabbo naam khuje ber kori.
// Runtime e pooled connection bhalo, tai unpooled naam gula seshe rakha.
function resolveDatabaseUrl(): string | undefined {
  const env = process.env;
  const direct = [env.DATABASE_URL, env.POSTGRES_URL].find(Boolean);
  if (direct) return direct;

  const keys = Object.keys(env).sort();
  const pooled = keys.filter(
    (k) =>
      (k.endsWith("_DATABASE_URL") || k.endsWith("_POSTGRES_URL")) &&
      !k.includes("UNPOOLED") &&
      !k.includes("NON_POOLING"),
  );
  for (const k of pooled) if (env[k]) return env[k];

  const unpooled = [
    env.DATABASE_URL_UNPOOLED,
    env.POSTGRES_URL_NON_POOLING,
    ...keys
      .filter((k) => k.endsWith("_DATABASE_URL_UNPOOLED") || k.endsWith("_POSTGRES_URL_NON_POOLING"))
      .map((k) => env[k]),
  ];
  return unpooled.find(Boolean);
}

const databaseUrl = resolveDatabaseUrl();
if (databaseUrl && !process.env.DATABASE_URL) {
  process.env.DATABASE_URL = databaseUrl;
}

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
    ...(databaseUrl ? { datasources: { db: { url: databaseUrl } } } : {}),
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
