import fs from 'fs/promises';
import path from 'path';
import prisma from './prisma.js';

type UserRecord = { id: number | string; email: string; password: string; createdAt: string };

const dataDir = path.join(process.cwd(), 'server', 'data');
const filePath = path.join(dataDir, 'users.json');

async function ensureFile() {
  try {
    await fs.mkdir(dataDir, { recursive: true });
    await fs.access(filePath);
  } catch (e) {
    // file or dir doesn't exist — create
    await fs.writeFile(filePath, '[]', 'utf-8');
  }
}

async function readFileUsers() {
  await ensureFile();
  const raw = await fs.readFile(filePath, 'utf-8');
  try {
    return JSON.parse(raw) as Array<any>;
  } catch (e) {
    return [];
  }
}

async function writeFileUsers(users: Array<any>) {
  await ensureFile();
  await fs.writeFile(filePath, JSON.stringify(users, null, 2), 'utf-8');
}

export async function findUserByEmail(email: string) {
  // Try Prisma first
  try {
    if (prisma) {
      // prisma may be null when DATABASE_URL is not configured
      // Use optional chaining to avoid runtime errors
      // @ts-ignore - generated client types available when prisma is enabled
      const u = await (prisma as any).user.findUnique({ where: { email } });
      if (u) return u as any;
    }
  } catch (e) {
    // fallback to file store
  }

  const users = await readFileUsers();
  return users.find((u) => u.email === email) || null;
}

export async function createUserFile(email: string, passwordHash: string) {
  // Try Prisma first
  try {
    if (prisma) {
      // @ts-ignore - generated client types available when prisma is enabled
      const u = await (prisma as any).user.create({ data: { email, password: passwordHash } });
      return u as any;
    }
  } catch (e) {
    // fallback to file store
  }

  const users = await readFileUsers();
  if (users.find((u) => u.email === email)) {
    const err: any = new Error('User already exists');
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
      return await (prisma as any).user.findMany({ select: { id: true, email: true, createdAt: true } });
    }
  } catch (e) {
    // fallback
  }
  const users = await readFileUsers();
  return users.map((u) => ({ id: u.id, email: u.email, createdAt: u.createdAt }));
}

export default { findUserByEmail, createUserFile, listUsersFile };
