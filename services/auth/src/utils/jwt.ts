import jwt from 'jsonwebtoken';
import config from '../config';
import { JwtPayload, AccessTokenPayload, RefreshTokenPayload } from '../types/auth.types';
import logger, { logToken } from './logger';

/**
 * Generate JWT access token (short-lived: 15 minutes)
 */
export function generateAccessToken(payload: {
  userId: string;
  email: string;
  role: string;
}): string {
  const tokenPayload: AccessTokenPayload = {
    userId: payload.userId,
    email: payload.email,
    role: payload.role as AccessTokenPayload['role'],
    type: 'access',
  };

  const token = jwt.sign(tokenPayload, config.JWT_SECRET, {
    expiresIn: config.ACCESS_TOKEN_EXPIRY,
    issuer: 'eduvidya-auth',
    audience: 'eduvidya-api',
  });

  logToken.issued(payload.userId, 'access');
  return token;
}

/**
 * Generate JWT refresh token (long-lived: 7 days)
 */
export function generateRefreshToken(payload: {
  userId: string;
  email: string;
  role: string;
}): string {
  const tokenPayload: RefreshTokenPayload = {
    userId: payload.userId,
    email: payload.email,
    role: payload.role as RefreshTokenPayload['role'],
    type: 'refresh',
  };

  const token = jwt.sign(tokenPayload, config.JWT_REFRESH_SECRET, {
    expiresIn: config.REFRESH_TOKEN_EXPIRY,
    issuer: 'eduvidya-auth',
    audience: 'eduvidya-api',
  });

  logToken.issued(payload.userId, 'refresh');
  return token;
}

/**
 * Generate both access and refresh tokens
 */
export function generateTokenPair(payload: {
  userId: string;
  email: string;
  role: string;
}): { accessToken: string; refreshToken: string } {
  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);
  return { accessToken, refreshToken };
}

/**
 * Verify and decode a JWT token
 */
export function verifyToken<T extends JwtPayload>(
  token: string,
  type: 'access' | 'refresh'
): T {
  const secret = type === 'access' ? config.JWT_SECRET : config.JWT_REFRESH_SECRET;

  try {
    const decoded = jwt.verify(token, secret, {
      issuer: 'eduvidya-auth',
      audience: 'eduvidya-api',
    }) as T;

    // Verify token type matches
    if (decoded.type !== type) {
      logToken.invalid(`Type mismatch: expected ${type}, got ${decoded.type}`);
      throw new Error('Invalid token type');
    }

    return decoded;
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      logToken.invalid('Token expired');
      throw new Error('Token has expired');
    }

    if (error instanceof jwt.JsonWebTokenError) {
      logToken.invalid(`JWT error: ${error.message}`);
      throw new Error('Invalid token');
    }

    throw error;
  }
}

/**
 * Decode a token without verification (for debugging)
 */
export function decodeToken<T extends JwtPayload>(token: string): T | null {
  try {
    return jwt.decode(token) as T;
  } catch {
    return null;
  }
}

/**
 * Get token expiration date
 */
export function getTokenExpiration(token: string): Date | null {
  const decoded = decodeToken<JwtPayload>(token);
  if (!decoded?.exp) return null;
  return new Date(decoded.exp * 1000);
}

/**
 * Check if token is expired
 */
export function isTokenExpired(token: string): boolean {
  const expiration = getTokenExpiration(token);
  if (!expiration) return true;
  return expiration < new Date();
}
