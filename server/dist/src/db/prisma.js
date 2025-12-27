import { PrismaClient } from '@prisma/client';
import config from '../config.js';
let prisma = null;
if (config.PRISMA_ENABLED) {
    try {
        prisma = new PrismaClient();
    }
    catch (e) {
        // If Prisma initialization fails, log and leave prisma null so callers can fall back
        // eslint-disable-next-line no-console
        console.error('Prisma initialization failed, falling back to file store:', e);
        prisma = null;
    }
}
else {
    // eslint-disable-next-line no-console
    console.warn('Prisma disabled by config — using fallback file store');
}
export default prisma;
//# sourceMappingURL=prisma.js.map