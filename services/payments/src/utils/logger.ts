import winston from 'winston';

const logFormat = winston.format.combine(
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  winston.format.errors({ stack: true }),
  winston.format.printf(({ level, message, timestamp, ...metadata }) => {
    let msg = `${timestamp} [${level.toUpperCase()}]: ${message}`;
    if (Object.keys(metadata).length > 0) {
      msg += ` ${JSON.stringify(metadata)}`;
    }
    return msg;
  })
);

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: logFormat,
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(winston.format.colorize(), logFormat),
    }),
    new winston.transports.File({
      filename: 'logs/error.log',
      level: 'error',
    }),
    new winston.transports.File({
      filename: 'logs/combined.log',
    }),
  ],
});

export const logPayment = {
  info: (message: string, metadata?: Record<string, unknown>) => {
    logger.info(`[PAYMENT] ${message}`, metadata);
  },
  success: (message: string, metadata?: Record<string, unknown>) => {
    logger.info(`[PAYMENT] ✓ ${message}`, metadata);
  },
  failure: (message: string, metadata?: Record<string, unknown>) => {
    logger.warn(`[PAYMENT] ✗ ${message}`, metadata);
  },
  error: (message: string, metadata?: Record<string, unknown>) => {
    logger.error(`[PAYMENT] ✗ ${message}`, metadata);
  },
};

export const logWebhook = {
  info: (message: string, metadata?: Record<string, unknown>) => {
    logger.info(`[WEBHOOK] ${message}`, metadata);
  },
  success: (message: string, metadata?: Record<string, unknown>) => {
    logger.info(`[WEBHOOK] ✓ ${message}`, metadata);
  },
  failure: (message: string, metadata?: Record<string, unknown>) => {
    logger.warn(`[WEBHOOK] ✗ ${message}`, metadata);
  },
  error: (message: string, metadata?: Record<string, unknown>) => {
    logger.error(`[WEBHOOK] ✗ ${message}`, metadata);
  },
};

export default logger;
