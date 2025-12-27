import config from './config.js';
const logWithLevel = (level, message, data) => {
    const timestamp = new Date().toISOString();
    const logEntry = {
        timestamp,
        level: level.toUpperCase(),
        message,
        ...(data && { data }),
        env: config.NODE_ENV,
    };
    // eslint-disable-next-line no-console
    console.log(JSON.stringify(logEntry));
};
export const logger = {
    info: (message, data) => logWithLevel('info', message, data),
    warn: (message, data) => logWithLevel('warn', message, data),
    error: (message, error) => logWithLevel('error', message, error),
};
//# sourceMappingURL=logger.js.map