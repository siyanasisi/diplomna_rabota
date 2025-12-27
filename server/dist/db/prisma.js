import { PrismaClient } from '@prisma/client';
// Initialize Prisma only when DATABASE_URL is present to avoid startup errors
let prisma;
if (process.env.DATABASE_URL) {
    try {
        prisma = new PrismaClient();
    }
    catch (e) {
        // If Prisma initialization fails, log and leave prisma undefined so callers can fall back
        // (store.ts is prepared to handle absence of Prisma)
        // eslint-disable-next-line no-console
        console.error('Prisma initialization failed, falling back to file store:', e);
        prisma = undefined;
    }
}
else {
    // eslint-disable-next-line no-console
    console.warn('DATABASE_URL not set — Prisma client will not be initialized, using fallback store');
}
export default prisma;
//# sourceMappingURL=prisma.js.map