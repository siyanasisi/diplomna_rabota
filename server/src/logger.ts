import config from './config.js';

type LogLevel = 'info' | 'warn' | 'error';

const logWithLevel = (level: LogLevel, message: string, data?: any) => {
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
  info: (message: string, data?: any) => logWithLevel('info', message, data),
  warn: (message: string, data?: any) => logWithLevel('warn', message, data),
  error: (message: string, error?: any) => logWithLevel('error', message, error),
};
