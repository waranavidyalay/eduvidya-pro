import winston from 'winston';
import config from '../config';

const { combine, timestamp, printf, colorize, errors } = winston.format;

// Custom log format
const logFormat = printf(({ level, message, timestamp, stack, ...metadata }) => {
  let msg = `${timestamp} [${level}]: ${message}`;
  
  if (Object.keys(metadata).length > 0) {
    msg += ` ${JSON.stringify(metadata)}`;
  }
  
  if (stack) {
    msg += `\n${stack}`;
  }
  
  return msg;
});

// Create logger instance
const logger = winston.createLogger({
  level: config.NODE_ENV === 'production' ? 'info' : 'debug',
  format: combine(
    errors({ stack: true }),
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    logFormat
  ),
  defaultMeta: { service: 'auth-service' },
  transports: [
    // Console transport
    new winston.transports.Console({
      format: combine(
        colorize({ all: true }),
        timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        logFormat
      ),
    }),
  ],
});

// Add file transports in production
if (config.NODE_ENV === 'production') {
  logger.add(
    new winston.transports.File({
      filename: 'logs/error.log',
      level: 'error',
      maxsize: 5242880, // 5MB
      maxFiles: 5,
    })
  );
  
  logger.add(
    new winston.transports.File({
      filename: 'logs/combined.log',
      maxsize: 5242880, // 5MB
      maxFiles: 5,
    })
  );
}

export default logger;

// Helper methods for specific use cases
export const logAuth = {
  success: (message: string, metadata?: Record<string, unknown>) => {
    logger.info(`[AUTH SUCCESS] ${message}`, metadata);
  },
  failure: (message: string, metadata?: Record<string, unknown>) => {
    logger.warn(`[AUTH FAILURE] ${message}`, metadata);
  },
  info: (message: string, metadata?: Record<string, unknown>) => {
    logger.info(`[AUTH] ${message}`, metadata);
  },
};

export const logOtp = {
  sent: (phone: string, type: string) => {
    logger.info(`[OTP SENT] Type: ${type} | Phone: ${maskPhone(phone)}`);
  },
  verified: (phone: string) => {
    logger.info(`[OTP VERIFIED] Phone: ${maskPhone(phone)}`);
  },
  failed: (phone: string, reason: string) => {
    logger.warn(`[OTP FAILED] Phone: ${maskPhone(phone)} | Reason: ${reason}`);
  },
  expired: (phone: string) => {
    logger.info(`[OTP EXPIRED] Phone: ${maskPhone(phone)}`);
  },
};

export const logToken = {
  issued: (userId: string, type: 'access' | 'refresh') => {
    logger.info(`[TOKEN ISSUED] UserId: ${userId} | Type: ${type}`);
  },
  refreshed: (userId: string) => {
    logger.info(`[TOKEN REFRESHED] UserId: ${userId}`);
  },
  revoked: (userId: string, type: string) => {
    logger.info(`[TOKEN REVOKED] UserId: ${userId} | Type: ${type}`);
  },
  invalid: (reason: string) => {
    logger.warn(`[TOKEN INVALID] Reason: ${reason}`);
  },
};

// Helper to mask phone number for logging
function maskPhone(phone: string): string {
  if (phone.length < 4) return '****';
  return phone.slice(0, 3) + '****' + phone.slice(-2);
}

export default logger;
