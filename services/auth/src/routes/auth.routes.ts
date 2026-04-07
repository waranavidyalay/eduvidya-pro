import { Router, Request, Response } from 'express';
import { PrismaClient, Role } from '@prisma/client';
import {
  registerSchema,
  loginSchema,
  verifyOtpSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  refreshTokenSchema,
  UserResponse,
  AuthResponse,
} from '../types/auth.types';
import { hashPassword, comparePassword } from '../utils/password';
import { generateTokenPair, verifyToken, generateAccessToken, generateRefreshToken } from '../utils/jwt';
import { createAndSendOtp, validateOtp } from '../utils/otp';
import { redisOps, REDIS_KEYS } from '../utils/redis';
import { asyncHandler, validateBody, authRateLimiter } from '../middleware';
import { logAuth } from '../utils/logger';
import config from '../config';

const router = Router();
const prisma = new PrismaClient();

// Extend Request type to include user
interface AuthenticatedRequest extends Request {
  user?: {
    userId: string;
    email: string;
    role: Role;
  };
}

/**
 * POST /auth/register
 * Register a new user
 */
router.post(
  '/register',
  authRateLimiter,
  validateBody(registerSchema),
  asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { name, email, phone, password, role } = req.body;

    // Check if email already exists
    const existingEmail = await prisma.user.findUnique({
      where: { email },
    });

    if (existingEmail) {
      res.status(409).json({
        success: false,
        error: {
          code: 'CONFLICT',
          message: 'Email already registered',
        },
      });
      return;
    }

    // Check if phone already exists
    const existingPhone = await prisma.user.findUnique({
      where: { phone },
    });

    if (existingPhone) {
      res.status(409).json({
        success: false,
        error: {
          code: 'CONFLICT',
          message: 'Phone number already registered',
        },
      });
      return;
    }

    // Hash password
    const passwordHash = await hashPassword(password);

    // Create user
    const user = await prisma.user.create({
      data: {
        name,
        email,
        phone,
        passwordHash,
        role,
        languagePref: 'MARATHI',
        isVerified: false,
        isEmailVerified: false,
        isPhoneVerified: false,
      },
    });

    logAuth.info('User registered', { userId: user.id, role });

    // Create role-specific profile
    await createRoleProfile(user.id, role);

    // Generate and send OTP
    const result = await createAndSendOtp(phone, 'verify', user.id);

    if (!result.success) {
      // OTP sending failed, but user is created
      res.status(201).json({
        success: true,
        data: {
          userId: user.id,
          message: 'Registration successful. However, OTP sending failed. Please try resending.',
        },
      });
      return;
    }

    res.status(201).json({
      success: true,
      data: {
        userId: user.id,
        message: 'Registration successful. OTP sent to your phone for verification.',
      },
    });
  })
);

/**
 * POST /auth/verify-otp
 * Verify phone number with OTP
 */
router.post(
  '/verify-otp',
  authRateLimiter,
  validateBody(verifyOtpSchema),
  asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { phone, otp } = req.body;

    // Validate OTP
    const validation = await validateOtp(phone, otp, 'verify');

    if (!validation.valid) {
      res.status(400).json({
        success: false,
        error: {
          code: 'INVALID_OTP',
          message: validation.error || 'Invalid OTP',
        },
      });
      return;
    }

    // Update user verification status
    await prisma.user.update({
      where: { phone },
      data: {
        isVerified: true,
        isPhoneVerified: true,
        isEmailVerified: true, // Email is verified when phone is verified
      },
    });

    logAuth.success('Phone verified', { phone });

    res.json({
      success: true,
      data: {
        message: 'Phone number verified successfully',
      },
    });
  })
);

/**
 * POST /auth/login
 * Login with email and password
 */
router.post(
  '/login',
  authRateLimiter,
  validateBody(loginSchema),
  asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { email, password } = req.body;

    // Find user by email
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      logAuth.failure('Login failed - user not found', { email });
      res.status(401).json({
        success: false,
        error: {
          code: 'INVALID_CREDENTIALS',
          message: 'Invalid email or password',
        },
      });
      return;
    }

    // Check if user is verified
    if (!user.isVerified) {
      logAuth.failure('Login failed - user not verified', { userId: user.id });
      res.status(403).json({
        success: false,
        error: {
          code: 'NOT_VERIFIED',
          message: 'Please verify your phone number first',
          userId: user.id,
        },
      });
      return;
    }

    // Check if user is active
    if (!user.isActive) {
      logAuth.failure('Login failed - user inactive', { userId: user.id });
      res.status(403).json({
        success: false,
        error: {
          code: 'ACCOUNT_DISABLED',
          message: 'Your account has been disabled. Please contact support.',
        },
      });
      return;
    }

    // Verify password
    const isPasswordValid = await comparePassword(password, user.passwordHash);

    if (!isPasswordValid) {
      logAuth.failure('Login failed - wrong password', { userId: user.id });
      res.status(401).json({
        success: false,
        error: {
          code: 'INVALID_CREDENTIALS',
          message: 'Invalid email or password',
        },
      });
      return;
    }

    // Generate tokens
    const tokens = generateTokenPair({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    // Store refresh token hash in Redis
    await redisOps.set(
      REDIS_KEYS.REFRESH_TOKEN(user.id),
      tokens.refreshToken,
      7 * 24 * 60 * 60 // 7 days in seconds
    );

    // Update last login
    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    logAuth.success('User logged in', { userId: user.id });

    const response: AuthResponse = {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };

    res.json({
      success: true,
      data: response,
    });
  })
);

/**
 * POST /auth/refresh
 * Refresh access token using refresh token
 */
router.post(
  '/refresh',
  validateBody(refreshTokenSchema),
  asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { refreshToken } = req.body;

    // Verify refresh token
    const decoded = verifyToken(refreshToken, 'refresh');

    // Check if token is blacklisted in Redis
    const storedToken = await redisOps.get(REDIS_KEYS.REFRESH_TOKEN(decoded.userId));

    if (!storedToken || storedToken !== refreshToken) {
      logAuth.failure('Token refresh failed - token revoked or not found', {
        userId: decoded.userId,
      });
      res.status(401).json({
        success: false,
        error: {
          code: 'TOKEN_REVOKED',
          message: 'Session has been invalidated. Please login again.',
        },
      });
      return;
    }

    // Get user from database
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
    });

    if (!user) {
      res.status(401).json({
        success: false,
        error: {
          code: 'USER_NOT_FOUND',
          message: 'User not found',
        },
      });
      return;
    }

    // Check if user is still active
    if (!user.isActive) {
      res.status(403).json({
        success: false,
        error: {
          code: 'ACCOUNT_DISABLED',
          message: 'Your account has been disabled',
        },
      });
      return;
    }

    // Rotate tokens: generate new pair and revoke old one
    const newTokens = generateTokenPair({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    // Update refresh token in Redis
    await redisOps.set(
      REDIS_KEYS.REFRESH_TOKEN(user.id),
      newTokens.refreshToken,
      7 * 24 * 60 * 60
    );

    logAuth.info('Token refreshed', { userId: user.id });

    res.json({
      success: true,
      data: {
        accessToken: newTokens.accessToken,
        refreshToken: newTokens.refreshToken,
      },
    });
  })
);

/**
 * POST /auth/logout
 * Logout and invalidate tokens
 */
router.post(
  '/logout',
  asyncHandler(async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    // Extract refresh token from body if provided
    const { refreshToken } = req.body;

    if (req.user?.userId) {
      // Delete refresh token from Redis
      await redisOps.del(REDIS_KEYS.REFRESH_TOKEN(req.user.userId));
      logAuth.info('User logged out', { userId: req.user.userId });
    } else if (refreshToken) {
      // If only refresh token is provided (without authentication)
      try {
        const decoded = verifyToken(refreshToken, 'refresh');
        await redisOps.del(REDIS_KEYS.REFRESH_TOKEN(decoded.userId));
        logAuth.info('User logged out via refresh token', { userId: decoded.userId });
      } catch {
        // Token invalid, just continue with logout
      }
    }

    res.json({
      success: true,
      data: {
        message: 'Logged out successfully',
      },
    });
  })
);

/**
 * POST /auth/forgot-password
 * Request password reset OTP
 */
router.post(
  '/forgot-password',
  authRateLimiter,
  validateBody(forgotPasswordSchema),
  asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { phone } = req.body;

    // Find user by phone
    const user = await prisma.user.findUnique({
      where: { phone },
    });

    if (!user) {
      // Don't reveal if user exists
      res.json({
        success: true,
        data: {
          message: 'If an account with this phone number exists, an OTP has been sent.',
        },
      });
      return;
    }

    // Send OTP for password reset
    const result = await createAndSendOtp(phone, 'reset', user.id);

    if (!result.success) {
      res.status(500).json({
        success: false,
        error: {
          code: 'OTP_SEND_FAILED',
          message: 'Failed to send OTP. Please try again.',
        },
      });
      return;
    }

    res.json({
      success: true,
      data: {
        message: 'OTP sent to your phone number for password reset.',
      },
    });
  })
);

/**
 * POST /auth/reset-password
 * Reset password using OTP
 */
router.post(
  '/reset-password',
  authRateLimiter,
  validateBody(resetPasswordSchema),
  asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { phone, otp, newPassword } = req.body;

    // Validate OTP
    const validation = await validateOtp(phone, otp, 'reset');

    if (!validation.valid) {
      res.status(400).json({
        success: false,
        error: {
          code: 'INVALID_OTP',
          message: validation.error || 'Invalid OTP',
        },
      });
      return;
    }

    // Find user
    const user = await prisma.user.findUnique({
      where: { phone },
    });

    if (!user) {
      res.status(404).json({
        success: false,
        error: {
          code: 'USER_NOT_FOUND',
          message: 'User not found',
        },
      });
      return;
    }

    // Hash new password
    const passwordHash = await hashPassword(newPassword);

    // Update password
    await prisma.user.update({
      where: { id: user.id },
      data: { passwordHash },
    });

    // Invalidate all refresh tokens for this user
    await redisOps.del(REDIS_KEYS.REFRESH_TOKEN(user.id));

    logAuth.success('Password reset', { userId: user.id });

    res.json({
      success: true,
      data: {
        message: 'Password reset successfully. Please login with your new password.',
      },
    });
  })
);

/**
 * GET /auth/me
 * Get current user profile (protected route)
 */
router.get(
  '/me',
  asyncHandler(async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    if (!req.user?.userId) {
      res.status(401).json({
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'Authentication required',
        },
      });
      return;
    }

    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        languagePref: true,
        board: true,
        grade: true,
        state: true,
        city: true,
        avatarUrl: true,
        isVerified: true,
        isPhoneVerified: true,
        isEmailVerified: true,
        isActive: true,
        lastLoginAt: true,
        createdAt: true,
      },
    });

    if (!user) {
      res.status(404).json({
        success: false,
        error: {
          code: 'USER_NOT_FOUND',
          message: 'User not found',
        },
      });
      return;
    }

    // Get role-specific profile
    let profileData = {};
    switch (user.role) {
      case Role.STUDENT:
        const studentProfile = await prisma.studentProfile.findUnique({
          where: { userId: user.id },
        });
        profileData = { profile: studentProfile };
        break;
      case Role.TUTOR:
        const tutorProfile = await prisma.tutorProfile.findUnique({
          where: { userId: user.id },
        });
        profileData = { profile: tutorProfile };
        break;
      case Role.PARENT:
        const parentProfile = await prisma.parentProfile.findUnique({
          where: { userId: user.id },
        });
        profileData = { profile: parentProfile };
        break;
      case Role.SCHOOL:
        const schoolProfile = await prisma.schoolProfile.findUnique({
          where: { userId: user.id },
        });
        profileData = { profile: schoolProfile };
        break;
    }

    const response: UserResponse = {
      ...user,
      createdAt: user.createdAt,
    };

    res.json({
      success: true,
      data: {
        ...response,
        ...profileData,
      },
    });
  })
);

/**
 * Helper function to create role-specific profile
 */
async function createRoleProfile(userId: string, role: Role): Promise<void> {
  switch (role) {
    case Role.STUDENT:
      await prisma.studentProfile.create({
        data: {
          userId,
          xpPoints: 0,
          level: 1,
          streakDays: 0,
          aiQueriesToday: 0,
          aiDailyLimit: 5,
        },
      });
      // Create wallet for student
      await prisma.wallet.create({
        data: {
          userId,
          balance: 0,
        },
      });
      break;

    case Role.TUTOR:
      await prisma.tutorProfile.create({
        data: {
          userId,
          hourlyRate: 0,
          groupRate: 0,
          rating: 0,
          totalRatings: 0,
          totalSessions: 0,
          isVerified: false,
          verificationStatus: 'PENDING',
        },
      });
      break;

    case Role.PARENT:
      await prisma.parentProfile.create({
        data: {
          userId,
          preferWhatsapp: true,
          preferEmail: true,
          weeklyReportDay: 6,
        },
      });
      break;

    case Role.SCHOOL:
      await prisma.schoolProfile.create({
        data: {
          userId,
          institutionName: '',
          institutionType: 'PRIVATE',
          address: '',
          city: '',
          state: '',
          pincode: '',
          principalName: '',
        },
      });
      break;
  }
}

export default router;
