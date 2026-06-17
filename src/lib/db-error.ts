import { Prisma } from "@prisma/client";

/**
 * True when the error looks like "the database is unreachable / not
 * configured" rather than a normal application error. Covers:
 *  - missing DATABASE_URL / DIRECT_URL (env not found)
 *  - cannot reach the Neon host, auth failed, etc. (Prisma P1xxx)
 */
export function isDbConnectionError(error: unknown): boolean {
  if (error instanceof Prisma.PrismaClientInitializationError) return true;

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    // P1000 auth failed, P1001 can't reach, P1002 timeout, P1003 db missing…
    return error.code.startsWith("P1");
  }

  if (error instanceof Error) {
    return /Environment variable not found|DATABASE_URL|DIRECT_URL|Can't reach database server|Authentication failed/i.test(
      error.message,
    );
  }

  return false;
}
