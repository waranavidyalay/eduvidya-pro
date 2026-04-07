import rateLimit from 'express-rate-limit';
import { Request, Response } from 'express';
import config from '../config';
import logger from '../utils/logger';

/**
 * Create a custom key generator for rate limiting
 */
function keyGenerator(req: Request): string {
  // Use IP address + email/phone if available for more precise limiting
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const identifier = req.body?.email || req.body?.phone || req.user?.userId || '';
  return `${ip}:${identifier}`;
}

/**
 * Custom handler for when rate limit is exceeded
 */
function handleRateLimit(req: Request, res: Response): void {
  logger.warn('Rate limit exceeded', {
    ip: req.ip,
    path: req.path,
    userId: req.user?.userId,
  });

  res.status(429).json({
    success: false,
    error: {
      code: 'TOO_MANY_REQUESTS',
      message: 'Too many attempts. Please try again later.',
      retryAfter: Math.round(config.RATE_LIMIT_WINDOW_MS / 1000 / 60) + ' minutes',
    },
  });
}

/**
 * Custom handler for successful requests (optional logging)
 */
function skipSuccessfulRequests(req: Request): boolean {
  // Don't skip - we want to limit all auth attempts
  return false;
}

/**
 * Custom handler for failed requests (optional logging)
 */
function incrementFailedRequests(req: Request): void {
  logger.debug('Auth attempt recorded', {
    ip: req.ip,
    path: req.path,
  });
}

/**
 * Authentication routes rate limiter
 * 5 attempts per 15 minutes
 */
export const authRateLimiter = rateLimit({
  windowMs: config.RATE_LIMIT_WINDOW_MS, // 15 minutes
  max: config.RATE_LIMIT_MAX_REQUESTS, // 5 requests per window
  message: {
    success: false,
    error: {
      code: 'TOO_MANY_REQUESTS',
      message: 'Too many authentication attempts. Please try again after 15 minutes.',
    },
  },
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  keyGenerator,
  handler: handleRateLimit,
  skipSuccessfulRequests,
  skip: (req) => {
    // Skip rate limiting for health checks
    return req.path === '/health';
  },
});

/**
 * Strict rate limiter for sensitive operations
 * 3 attempts per 15 minutes
 */
export const strictRateLimiter = rateLimit({
  windowMs: config.RATE_LIMIT_WINDOW_MS,
  max: 3,
  message: {
    success: false,
    error: {
      code: 'TOO_MANY_REQUESTS',
      message: 'Too many attempts. Please try again after 15 minutes.',
    },
  },
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req: Request) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const phone = req.body?.phone || '';
    return `${ip}:${phone}:strict`;
  },
  handler: handleRateLimiter,
});

/**
 * General API rate limiter
 * 100 requests per minute
 */
export const apiRateLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 100,
  message: {
    success: false,
    error: {
      code: 'TOO_MANY_REQUESTS',
      message: 'Too many API requests. Please slow down.',
    },
  },
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req: Request) => {
    return req.user?.userId || req.ip || 'unknown';
  },
});
