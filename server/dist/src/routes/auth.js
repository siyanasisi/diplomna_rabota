import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { SignupSchema, LoginSchema } from '../validation/auth.js';
import store from '../db/store.js';
import config from '../config.js';
import { logger } from '../logger.js';
import { HTTP, ERRORS, SUCCESS, JWT as JWT_CONFIG } from '../constants.js';
config.assertEnv();
const router = Router();
router.post('/signup', async (req, res) => {
    try {
        const body = SignupSchema.parse(req.body);
        const { email, password } = body;
        const hash = await bcrypt.hash(password, 10);
        const user = await store.createUserFile(email, hash);
        logger.info(`User signup: ${email}`);
        res.status(HTTP.CREATED).json({
            message: SUCCESS.USER_CREATED,
            user: { id: user.id, email: user.email, createdAt: user.createdAt },
        });
    }
    catch (e) {
        if (e?.name === 'ZodError') {
            logger.warn(`Signup validation: ${e.errors?.[0]?.message}`);
            return res.status(HTTP.BAD_REQUEST).json({ error: e.errors?.[0]?.message || ERRORS.INVALID_EMAIL });
        }
        if (e?.code === 'P2002' || (e?.message && e.message.includes('already'))) {
            logger.warn(`Duplicate user signup: ${req.body?.email}`);
            return res.status(HTTP.CONFLICT).json({ error: ERRORS.USER_EXISTS });
        }
        logger.error(`Signup error: ${e?.message}`, e);
        res.status(HTTP.INTERNAL_ERROR).json({ error: ERRORS.INTERNAL });
    }
});
router.post('/login', async (req, res) => {
    try {
        const body = LoginSchema.parse(req.body);
        const { email, password } = body;
        const user = await store.findUserByEmail(email);
        if (!user) {
            logger.warn(`Login failed: user not found (${email})`);
            return res.status(HTTP.UNAUTHORIZED).json({ error: ERRORS.INVALID_CREDENTIALS });
        }
        const valid = await bcrypt.compare(password, user.password);
        if (!valid) {
            logger.warn(`Login failed: invalid password (${email})`);
            return res.status(HTTP.UNAUTHORIZED).json({ error: ERRORS.INVALID_CREDENTIALS });
        }
        const token = jwt.sign({ userId: user.id, email }, config.JWT_SECRET, { expiresIn: JWT_CONFIG.EXPIRES_IN });
        logger.info(`User login: ${email}`);
        res.json({ message: SUCCESS.LOGIN_SUCCESS, token });
    }
    catch (e) {
        if (e?.name === 'ZodError') {
            logger.warn(`Login validation: ${e.errors?.[0]?.message}`);
            return res.status(HTTP.BAD_REQUEST).json({ error: e.errors?.[0]?.message || ERRORS.MISSING_FIELDS });
        }
        logger.error(`Login error: ${e?.message}`, e);
        res.status(HTTP.INTERNAL_ERROR).json({ error: ERRORS.INTERNAL });
    }
});
export default router;
//# sourceMappingURL=auth.js.map