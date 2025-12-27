import { Router } from 'express';
import prisma from '../db/prisma.js';
const router = Router();
// GET /admin/users - list all users (dev only)
router.get('/users', async (req, res) => {
    try {
        const users = await prisma.user.findMany({ select: { id: true, email: true, createdAt: true } });
        res.json({ users });
    }
    catch (err) {
        console.error('Error fetching users:', err);
        res.status(500).json({ error: 'Failed to fetch users' });
    }
});
export default router;
//# sourceMappingURL=admin.js.map