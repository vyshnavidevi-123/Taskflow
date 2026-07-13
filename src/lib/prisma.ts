import { PrismaClient } from "@prisma/client";

// Prevents exhausting the PostgreSQL connection pool during Next.js
// hot-reloading in development by caching the client on the global object.
const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
