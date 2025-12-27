import fs from 'fs/promises';
import path from 'path';
import prisma from './prisma.js';
const dataDir = path.join(process.cwd(), 'server', 'data');
const filePath = path.join(dataDir, 'users.json');
async function ensureFile() {
    try {
        await fs.mkdir(dataDir, { recursive: true });
        await fs.access(filePath);
    }
    catch (e) {
        // file or dir doesn't exist — create
        await fs.writeFile(filePath, '[]', 'utf-8');
    }
}
async function readFileUsers() {
    await ensureFile();
    const raw = await fs.readFile(filePath, 'utf-8');
    try {
        return JSON.parse(raw);
    }
    catch (e) {
        return [];
    }
}
async function writeFileUsers(users) {
    await ensureFile();
    await fs.writeFile(filePath, JSON.stringify(users, null, 2), 'utf-8');
}
export async function findUserByEmail(email) {
    // Try Prisma first
    try {
        if (prisma) {
            // prisma may be null when DATABASE_URL is not configured
            // Use optional chaining to avoid runtime errors
            // @ts-ignore - generated client types available when prisma is enabled
            const u = await prisma.user.findUnique({ where: { email } });
            if (u)
                return u;
        }
    }
    catch (e) {
        // fallback to file store
    }
    const users = await readFileUsers();
    return users.find((u) => u.email === email) || null;
}
export async function createUserFile(email, passwordHash) {
    // Try Prisma first
    try {
        if (prisma) {
            // @ts-ignore - generated client types available when prisma is enabled
            const u = await prisma.user.create({ data: { email, password: passwordHash } });
            return u;
        }
    }
    catch (e) {
        // fallback to file store
    }
    const users = await readFileUsers();
    if (users.find((u) => u.email === email)) {
        const err = new Error('User already exists');
        err.code = 'P2002';
        throw err;
    }
    const newUser = {
        id: Date.now(),
        email,
        password: passwordHash,
        createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    await writeFileUsers(users);
    return newUser;
}
export async function listUsersFile() {
    // Prefer Prisma when available
    try {
        if (prisma) {
            // @ts-ignore
            return await prisma.user.findMany({ select: { id: true, email: true, createdAt: true } });
        }
    }
    catch (e) {
        // fallback
    }
    const users = await readFileUsers();
    return users.map((u) => ({ id: u.id, email: u.email, createdAt: u.createdAt }));
}
export default { findUserByEmail, createUserFile, listUsersFile };
//# sourceMappingURL=store.js.map