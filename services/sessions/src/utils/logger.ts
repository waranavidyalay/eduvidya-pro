import winston from 'winston';
import config from '../config';

const { combine, timestamp, printf, colorize, errors } = winston.format;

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

const logger = winston.createLogger({
  level: config.NODE_ENV === 'production' ? 'info' : 'debug',
  format: combine(
    errors({ stack: true }),
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    logFormat
  ),
  defaultMeta: { service: 'sessions-service' },
  transports: [
    new winston.transports.Console({
      format: combine(
        colorize({ all: true }),
        timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        logFormat
      ),
    }),
  ],
});

export default logger;

// Session-specific logging helpers
export const logSession = {
  booked: (sessionId: string, tutorId: string, studentId: string) => {
    logger.info(`[SESSION BOOKED] ID: ${sessionId} | Tutor: ${tutorId} | Student: ${studentId}`);
  },
  confirmed: (sessionId: string) => {
    logger.info(`[SESSION CONFIRMED] ID: ${sessionId}`);
  },
  started: (sessionId: string, userId: string) => {
    logger.info(`[SESSION STARTED] ID: ${sessionId} | User: ${userId}`);
  },
  completed: (sessionId: string) => {
    logger.info(`[SESSION COMPLETED] ID: ${sessionId}`);
  },
  cancelled: (sessionId: string, cancelledBy: string, reason?: string) => {
    logger.info(`[SESSION CANCELLED] ID: ${sessionId} | By: ${cancelledBy} | Reason: ${reason || 'N/A'}`);
  },
  noShow: (sessionId: string, userId: string) => {
    logger.warn(`[SESSION NO-SHOW] ID: ${sessionId} | User: ${userId}`);
  },
  error: (sessionId: string, error: string) => {
    logger.error(`[SESSION ERROR] ID: ${sessionId} | Error: ${error}`);
  },
};

export const logAgora = {
  tokenGenerated: (sessionId: string, userId: string, role: string) => {
    logger.debug(`[AGORA TOKEN] Session: ${sessionId} | User: ${userId} | Role: ${role}`);
  },
  channelJoined: (channel: string, userId: string) => {
    logger.info(`[AGORA JOINED] Channel: ${channel} | User: ${userId}`);
  },
  channelLeft: (channel: string, userId: string) => {
    logger.info(`[AGORA LEFT] Channel: ${channel} | User: ${userId}`);
  },
  recordingStarted: (sessionId: string) => {
    logger.info(`[AGORA RECORDING] Started for Session: ${sessionId}`);
  },
  recordingStopped: (sessionId: string, recordingId: string) => {
    logger.info(`[AGORA RECORDING] Stopped | Session: ${sessionId} | Recording: ${recordingId}`);
  },
};

export const logPayment = {
  initiated: (orderId: string, sessionId: string, amount: number) => {
    logger.info(`[PAYMENT INIT] Order: ${orderId} | Session: ${sessionId} | Amount: ${amount}`);
  },
  captured: (paymentId: string, orderId: string) => {
    logger.info(`[PAYMENT CAPTURED] Payment: ${paymentId} | Order: ${orderId}`);
  },
  refunded: (refundId: string, paymentId: string, amount: number) => {
    logger.info(`[PAYMENT REFUNDED] Refund: ${refundId} | Payment: ${paymentId} | Amount: ${amount}`);
  },
  failed: (orderId: string, reason: string) => {
    logger.error(`[PAYMENT FAILED] Order: ${orderId} | Reason: ${reason}`);
  },
};

export default logger;
