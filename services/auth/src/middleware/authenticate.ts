import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';
import { AccessTokenPayload } from '../types/auth.types';
import logger from '../utils/logger';

/**
 * Authentication middleware
 * Verifies JWT access token and attaches user info to request
 */
export function authenticate(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  try {
    // Extract token from Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      res.status(401).json({
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'No authorization token provided',
        },
      });
      return;
    }

    // Check Bearer format
    const parts = authHeader.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      res.status(401).json({
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'Invalid authorization format. Use: Bearer <token>',
        },
      });
      return;
    }

    const token = parts[1];

    // Verify token
    const decoded = verifyToken<AccessTokenPayload>(token, 'access');

    // Attach user info to request
    req.user = {
      userId: decoded.userId,
      email: decoded.email,
      role: decoded.role,
    };

    next();
  } catch (error) {
    const message = (error as Error).message;

    if (message.includes('expired')) {
      res.status(401).json({
        success: false,
        error: {
          code: 'TOKEN_EXPIRED',
          message: 'Access token has expired. Please refresh your token.',
        },
      });
      return;
    }

    logger.warn('Authentication failed', {
      error: message,
      ip: req.ip,
      path: req.path,
    });

    res.status(401).json({
      success: false,
      error: {
        code: 'UNAUTHORIZED',
        message: 'Invalid access token',
      },
    });
  }
}

/**
 * Optional authentication middleware
 * Attaches user info if valid token exists, but doesn't fail if not
 */
export function optionalAuthenticate(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      next();
      return;
    }

    const parts = authHeader.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
      next();
      return;
    }

    const token = parts[1];
    const decoded = verifyToken<AccessTokenPayload>(token, 'access');

    req.user = {
      userId: decoded.userId,
      email: decoded.email,
      role: decoded.role,
    };

    next();
  } catch {
    // Silently continue without user info
    next();
  }
}
