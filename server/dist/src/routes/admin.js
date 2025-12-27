import { Router } from 'express';
import store from '../db/store.js';
import adminAuth from '../middleware/adminAuth.js';
const router = Router();
// Dev-only admin endpoint protected by adminAuth middleware
router.get('/users', adminAuth, async (req, res) => {
    try {
        const users = await store.listUsersFile();
        res.json({ users });
    }
    catch (err) {
        console.error('Error fetching users:', err);
        res.status(500).json({ error: 'Failed to fetch users' });
    }
});
export default router;
//# sourceMappingURL=admin.js.map