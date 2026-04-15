import pino from 'pino';

const logLevel = process.env.LOG_LEVEL || 'info';

export const logger = pino({
  level: logLevel,
  transport: {
    target: 'pino-pretty',
    options: {
      colorize: true,
      translateTime: 'SYS:standard',
      ignore: 'pid,hostname',
      singleLine: process.env.NODE_ENV === 'production',
    },
  },
  base: {
    env: process.env.NODE_ENV,
    service: 'kros-automation',
  },
});

export function createChildLogger(context: string) {
  return logger.child({ context });
}
