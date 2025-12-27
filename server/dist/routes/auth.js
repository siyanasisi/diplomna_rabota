import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../db/prisma.js';
import store from '../db/store.js';
import dotenv from 'dotenv';
dotenv.config();
const router = Router();
router.post("/signup", async (req, res) => {
    const { email, password } = req.body;
    try {
        const hash = await bcrypt.hash(password, 10);
        const user = await store.createUserFile(email, hash);
        res.json({ message: "User created", user });
    }
    catch (e) {
        if (e?.code === 'P2002' || e?.message?.toLowerCase().includes('already')) {
            return res.status(400).json({ error: 'User already exists' });
        }
        console.error('Signup error:', e);
        res.status(500).json({ error: 'Internal server error' });
    }
});
router.post("/login", async (req, res) => {
    const { email, password } = req.body;
    const user = await store.findUserByEmail(email);
    if (!user) {
        return res.status(400).json({ error: "Invalid email or password" });
    }
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
        return res.status(400).json({ error: "Invalid email or password" });
    }
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        return res.status(500).json({ error: "Server JWT secret not configured" });
    }
    const token = jwt.sign({ userId: user.id }, secret);
    res.json({ token });
});
export default router;
//# sourceMappingURL=auth.js.map