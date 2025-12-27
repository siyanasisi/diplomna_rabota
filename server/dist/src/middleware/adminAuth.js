import jwt from 'jsonwebtoken';
import config from '../config.js';
import { logger } from '../logger.js';
import { HTTP, ERRORS } from '../constants.js';
const adminAuth = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            logger.warn('Admin auth: missing Bearer token');
            return res.status(HTTP.UNAUTHORIZED).json({ error: ERRORS.MISSING_TOKEN });
        }
        const token = authHeader.slice(7);
        const payload = jwt.verify(token, config.JWT_SECRET);
        req.user = payload;
        logger.info(`Admin auth: verified token for user ${payload.email}`);
        next();
    }
    catch (e) {
        logger.warn(`Admin auth failed: ${e?.message}`);
        const statusCode = e?.name === 'TokenExpiredError' ? HTTP.UNAUTHORIZED : HTTP.FORBIDDEN;
        res.status(statusCode).json({ error: ERRORS.INVALID_TOKEN });
    }
};
export default adminAuth;
//# sourceMappingURL=adminAuth.js.map