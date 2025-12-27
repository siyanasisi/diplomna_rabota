import dotenv from 'dotenv';
dotenv.config();
export const DATABASE_URL = process.env.DATABASE_URL || '';
export const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-please-change';
export const PORT = Number(process.env.PORT || 5000);
export const NODE_ENV = process.env.NODE_ENV || 'development';
export const PRISMA_ENABLED = DATABASE_URL.length > 0;
export const IS_PRODUCTION = NODE_ENV === 'production';
export function assertEnv() {
    if (!JWT_SECRET) {
        throw new Error('JWT_SECRET is not set in environment');
    }
}
export default {
    DATABASE_URL,
    JWT_SECRET,
    PORT,
    NODE_ENV,
    PRISMA_ENABLED,
    IS_PRODUCTION,
    assertEnv,
};
//# sourceMappingURL=config.js.map