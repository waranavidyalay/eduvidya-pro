import request from 'supertest';
import express from 'express';
import authRoutes from '../routes/auth.routes';
import { errorHandler } from '../middleware/errorHandler';
import { PrismaClient, Role } from '@prisma/client';

// Mock Prisma
const mockPrisma = {
  user: {
    findUnique: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
  },
  studentProfile: {
    create: jest.fn(),
    findUnique: jest.fn(),
  },
  tutorProfile: {
    create: jest.fn(),
    findUnique: jest.fn(),
  },
  parentProfile: {
    create: jest.fn(),
    findUnique: jest.fn(),
  },
  schoolProfile: {
    create: jest.fn(),
    findUnique: jest.fn(),
  },
  wallet: {
    create: jest.fn(),
  },
};

// Mock PrismaClient
jest.mock('@prisma/client', () => ({
  PrismaClient: jest.fn().mockImplementation(() => mockPrisma),
  Role: {
    STUDENT: 'STUDENT',
    TUTOR: 'TUTOR',
    PARENT: 'PARENT',
    SCHOOL: 'SCHOOL',
    ADMIN: 'ADMIN',
  },
}));

// Create test app
const createTestApp = () => {
  const app = express();
  app.use(express.json());
  app.use('/auth', authRoutes);
  app.use(errorHandler);
  return app;
};

describe('Auth Routes', () => {
  let app: express.Express;

  beforeEach(() => {
    app = createTestApp();
    jest.clearAllMocks();
  });

  describe('POST /auth/register', () => {
    const validRegistration = {
      name: 'Test User',
      email: 'test@example.com',
      phone: '+919876543210',
      password: 'Test1234',
      role: 'STUDENT',
    };

    it('should register a new user successfully', async () => {
      mockPrisma.user.findUnique.mockResolvedValueOnce(null); // Email check
      mockPrisma.user.findUnique.mockResolvedValueOnce(null); // Phone check
      mockPrisma.user.create.mockResolvedValue({
        id: 'user-123',
        ...validRegistration,
        passwordHash: 'hashed-password',
        isVerified: false,
      });
      mockPrisma.studentProfile.create.mockResolvedValue({
        id: 'profile-123',
        userId: 'user-123',
      });
      mockPrisma.wallet.create.mockResolvedValue({
        id: 'wallet-123',
        userId: 'user-123',
      });

      const response = await request(app)
        .post('/auth/register')
        .send(validRegistration);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.userId).toBe('user-123');
      expect(response.body.data.message).toContain('OTP sent');
    });

    it('should return 409 if email already exists', async () => {
      mockPrisma.user.findUnique.mockResolvedValueOnce({
        id: 'existing-user',
        email: validRegistration.email,
      });

      const response = await request(app)
        .post('/auth/register')
        .send(validRegistration);

      expect(response.status).toBe(409);
      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('CONFLICT');
      expect(response.body.error.message).toContain('Email');
    });

    it('should return 409 if phone already exists', async () => {
      mockPrisma.user.findUnique.mockResolvedValueOnce(null); // Email check passes
      mockPrisma.user.findUnique.mockResolvedValueOnce({
        id: 'existing-user',
        phone: validRegistration.phone,
      });

      const response = await request(app)
        .post('/auth/register')
        .send(validRegistration);

      expect(response.status).toBe(409);
      expect(response.body.success).toBe(false);
      expect(response.body.error.message).toContain('Phone');
    });

    it('should return 400 for invalid email', async () => {
      const response = await request(app)
        .post('/auth/register')
        .send({ ...validRegistration, email: 'invalid-email' });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('VALIDATION_ERROR');
    });

    it('should return 400 for invalid phone format', async () => {
      const response = await request(app)
        .post('/auth/register')
        .send({ ...validRegistration, phone: '1234567890' });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 400 for weak password', async () => {
      const response = await request(app)
        .post('/auth/register')
        .send({ ...validRegistration, password: 'weak' });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 400 for invalid role', async () => {
      const response = await request(app)
        .post('/auth/register')
        .send({ ...validRegistration, role: 'INVALID_ROLE' });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe('POST /auth/verify-otp', () => {
    it('should verify OTP successfully', async () => {
      mockPrisma.user.update.mockResolvedValue({
        id: 'user-123',
        isVerified: true,
      });

      const response = await request(app)
        .post('/auth/verify-otp')
        .send({ phone: '+919876543210', otp: '123456' });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.message).toContain('verified');
    });

    it('should return 400 for invalid OTP format', async () => {
      const response = await request(app)
        .post('/auth/verify-otp')
        .send({ phone: '+919876543210', otp: '12345' }); // 5 digits instead of 6

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 400 for invalid phone format', async () => {
      const response = await request(app)
        .post('/auth/verify-otp')
        .send({ phone: '1234567890', otp: '123456' });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe('POST /auth/login', () => {
    const validLogin = {
      email: 'test@example.com',
      password: 'Test1234',
    };

    it('should login successfully with valid credentials', async () => {
      mockPrisma.user.findUnique.mockResolvedValueOnce({
        id: 'user-123',
        email: validLogin.email,
        passwordHash: '$2a$12$hashedpassword',
        role: Role.STUDENT,
        isVerified: true,
        isActive: true,
        name: 'Test User',
      });
      mockPrisma.user.update.mockResolvedValue({
        id: 'user-123',
        lastLoginAt: new Date(),
      });

      const response = await request(app)
        .post('/auth/login')
        .send(validLogin);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.accessToken).toBeDefined();
      expect(response.body.data.refreshToken).toBeDefined();
      expect(response.body.data.user.id).toBe('user-123');
    });

    it('should return 401 for non-existent user', async () => {
      mockPrisma.user.findUnique.mockResolvedValueOnce(null);

      const response = await request(app)
        .post('/auth/login')
        .send(validLogin);

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('INVALID_CREDENTIALS');
    });

    it('should return 403 for unverified user', async () => {
      mockPrisma.user.findUnique.mockResolvedValueOnce({
        id: 'user-123',
        email: validLogin.email,
        passwordHash: '$2a$12$hashedpassword',
        role: Role.STUDENT,
        isVerified: false,
        isActive: true,
      });

      const response = await request(app)
        .post('/auth/login')
        .send(validLogin);

      expect(response.status).toBe(403);
      expect(response.body.error.code).toBe('NOT_VERIFIED');
    });

    it('should return 403 for inactive user', async () => {
      mockPrisma.user.findUnique.mockResolvedValueOnce({
        id: 'user-123',
        email: validLogin.email,
        passwordHash: '$2a$12$hashedpassword',
        role: Role.STUDENT,
        isVerified: true,
        isActive: false,
      });

      const response = await request(app)
        .post('/auth/login')
        .send(validLogin);

      expect(response.status).toBe(403);
      expect(response.body.error.code).toBe('ACCOUNT_DISABLED');
    });

    it('should return 401 for wrong password', async () => {
      mockPrisma.user.findUnique.mockResolvedValueOnce({
        id: 'user-123',
        email: validLogin.email,
        passwordHash: '$2a$12$hashedpassword',
        role: Role.STUDENT,
        isVerified: true,
        isActive: true,
      });

      const response = await request(app)
        .post('/auth/login')
        .send({ ...validLogin, password: 'WrongPassword123' });

      expect(response.status).toBe(401);
      expect(response.body.error.code).toBe('INVALID_CREDENTIALS');
    });

    it('should return 400 for missing email', async () => {
      const response = await request(app)
        .post('/auth/login')
        .send({ password: 'Test1234' });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 400 for invalid email format', async () => {
      const response = await request(app)
        .post('/auth/login')
        .send({ email: 'not-an-email', password: 'Test1234' });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe('POST /auth/refresh', () => {
    it('should refresh tokens successfully', async () => {
      const { generateTokenPair, verifyToken } = require('../utils/jwt');
      const tokens = generateTokenPair({
        userId: 'user-123',
        email: 'test@example.com',
        role: Role.STUDENT,
      });

      // Mock the Redis to return the refresh token
      const { redisOps } = require('../utils/redis');
      redisOps.get.mockResolvedValueOnce(tokens.refreshToken);

      mockPrisma.user.findUnique.mockResolvedValueOnce({
        id: 'user-123',
        email: 'test@example.com',
        role: Role.STUDENT,
        isActive: true,
      });

      const response = await request(app)
        .post('/auth/refresh')
        .send({ refreshToken: tokens.refreshToken });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.accessToken).toBeDefined();
      expect(response.body.data.refreshToken).toBeDefined();
    });

    it('should return 401 for invalid refresh token', async () => {
      const response = await request(app)
        .post('/auth/refresh')
        .send({ refreshToken: 'invalid-token' });

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
    });

    it('should return 401 for revoked refresh token', async () => {
      const { generateTokenPair } = require('../utils/jwt');
      const tokens = generateTokenPair({
        userId: 'user-123',
        email: 'test@example.com',
        role: Role.STUDENT,
      });

      const { redisOps } = require('../utils/redis');
      redisOps.get.mockResolvedValueOnce(null); // Token not in Redis

      const response = await request(app)
        .post('/auth/refresh')
        .send({ refreshToken: tokens.refreshToken });

      expect(response.status).toBe(401);
      expect(response.body.error.code).toBe('TOKEN_REVOKED');
    });

    it('should return 400 for missing refresh token', async () => {
      const response = await request(app)
        .post('/auth/refresh')
        .send({});

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe('POST /auth/logout', () => {
    it('should logout successfully with auth', async () => {
      const { generateAccessToken } = require('../utils/jwt');
      const token = generateAccessToken({
        userId: 'user-123',
        email: 'test@example.com',
        role: Role.STUDENT,
      });

      const response = await request(app)
        .post('/auth/logout')
        .set('Authorization', `Bearer ${token}`)
        .send({});

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.message).toContain('Logged out');
    });

    it('should logout successfully with refresh token', async () => {
      const { generateTokenPair } = require('../utils/jwt');
      const tokens = generateTokenPair({
        userId: 'user-123',
        email: 'test@example.com',
        role: Role.STUDENT,
      });

      const response = await request(app)
        .post('/auth/logout')
        .send({ refreshToken: tokens.refreshToken });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });
  });

  describe('POST /auth/forgot-password', () => {
    it('should send OTP for existing user', async () => {
      mockPrisma.user.findUnique.mockResolvedValueOnce({
        id: 'user-123',
        phone: '+919876543210',
      });

      const response = await request(app)
        .post('/auth/forgot-password')
        .send({ phone: '+919876543210' });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.message).toContain('OTP sent');
    });

    it('should return success even for non-existent user (security)', async () => {
      mockPrisma.user.findUnique.mockResolvedValueOnce(null);

      const response = await request(app)
        .post('/auth/forgot-password')
        .send({ phone: '+919876543210' });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      // Should not reveal if user exists
    });

    it('should return 400 for invalid phone format', async () => {
      const response = await request(app)
        .post('/auth/forgot-password')
        .send({ phone: '1234567890' });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe('POST /auth/reset-password', () => {
    it('should reset password successfully', async () => {
      mockPrisma.user.findUnique.mockResolvedValueOnce({
        id: 'user-123',
        phone: '+919876543210',
        passwordHash: '$2a$12$oldpassword',
      });
      mockPrisma.user.update.mockResolvedValue({
        id: 'user-123',
        passwordHash: '$2a$12$newpassword',
      });

      const response = await request(app)
        .post('/auth/reset-password')
        .send({
          phone: '+919876543210',
          otp: '123456',
          newPassword: 'NewPassword123',
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.message).toContain('successfully');
    });

    it('should return 400 for invalid OTP', async () => {
      const response = await request(app)
        .post('/auth/reset-password')
        .send({
          phone: '+919876543210',
          otp: '123456',
          newPassword: 'NewPassword123',
        });

      expect(response.status).toBe(400);
      expect(response.body.error.code).toBe('INVALID_OTP');
    });

    it('should return 400 for weak new password', async () => {
      const response = await request(app)
        .post('/auth/reset-password')
        .send({
          phone: '+919876543210',
          otp: '123456',
          newPassword: 'weak',
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /auth/me', () => {
    it('should return user profile for authenticated user', async () => {
      const { generateAccessToken } = require('../utils/jwt');
      const token = generateAccessToken({
        userId: 'user-123',
        email: 'test@example.com',
        role: Role.STUDENT,
      });

      mockPrisma.user.findUnique.mockResolvedValueOnce({
        id: 'user-123',
        name: 'Test User',
        email: 'test@example.com',
        phone: '+919876543210',
        role: Role.STUDENT,
        languagePref: 'MARATHI',
        board: null,
        grade: 10,
        state: 'Maharashtra',
        city: 'Kolhapur',
        avatarUrl: null,
        isVerified: true,
        isPhoneVerified: true,
        isEmailVerified: true,
        isActive: true,
        lastLoginAt: new Date(),
        createdAt: new Date(),
      });
      mockPrisma.studentProfile.findUnique.mockResolvedValueOnce({
        id: 'profile-123',
        userId: 'user-123',
        xpPoints: 100,
        level: 2,
      });

      const response = await request(app)
        .get('/auth/me')
        .set('Authorization', `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe('user-123');
      expect(response.body.data.name).toBe('Test User');
      expect(response.body.data.profile).toBeDefined();
    });

    it('should return 401 without auth token', async () => {
      const response = await request(app).get('/auth/me');

      expect(response.status).toBe(401);
      expect(response.body.error.code).toBe('UNAUTHORIZED');
    });

    it('should return 401 for invalid token', async () => {
      const response = await request(app)
        .get('/auth/me')
        .set('Authorization', 'Bearer invalid-token');

      expect(response.status).toBe(401);
      expect(response.body.error.code).toBe('UNAUTHORIZED');
    });

    it('should return 404 for non-existent user', async () => {
      const { generateAccessToken } = require('../utils/jwt');
      const token = generateAccessToken({
        userId: 'non-existent',
        email: 'test@example.com',
        role: Role.STUDENT,
      });

      mockPrisma.user.findUnique.mockResolvedValueOnce(null);

      const response = await request(app)
        .get('/auth/me')
        .set('Authorization', `Bearer ${token}`);

      expect(response.status).toBe(404);
    });
  });
});

describe('Validation Tests', () => {
  describe('Zod Schemas', () => {
    const { registerSchema, loginSchema, verifyOtpSchema } = require('../types/auth.types');

    it('should validate valid registration data', () => {
      const data = {
        name: 'Test User',
        email: 'test@example.com',
        phone: '+919876543210',
        password: 'Test1234',
        role: 'STUDENT',
      };

      const result = registerSchema.safeParse(data);
      expect(result.success).toBe(true);
    });

    it('should reject email without @', () => {
      const data = {
        name: 'Test User',
        email: 'testexample.com',
        phone: '+919876543210',
        password: 'Test1234',
        role: 'STUDENT',
      };

      const result = registerSchema.safeParse(data);
      expect(result.success).toBe(false);
    });

    it('should reject Indian phone without +91', () => {
      const data = {
        name: 'Test User',
        email: 'test@example.com',
        phone: '9876543210',
        password: 'Test1234',
        role: 'STUDENT',
      };

      const result = registerSchema.safeParse(data);
      expect(result.success).toBe(false);
    });

    it('should reject password without uppercase', () => {
      const data = {
        name: 'Test User',
        email: 'test@example.com',
        phone: '+919876543210',
        password: 'test1234',
        role: 'STUDENT',
      };

      const result = registerSchema.safeParse(data);
      expect(result.success).toBe(false);
    });

    it('should reject password without number', () => {
      const data = {
        name: 'Test User',
        email: 'test@example.com',
        phone: '+919876543210',
        password: 'TestPassword',
        role: 'STUDENT',
      };

      const result = registerSchema.safeParse(data);
      expect(result.success).toBe(false);
    });

    it('should reject short name', () => {
      const data = {
        name: 'T',
        email: 'test@example.com',
        phone: '+919876543210',
        password: 'Test1234',
        role: 'STUDENT',
      };

      const result = registerSchema.safeParse(data);
      expect(result.success).toBe(false);
    });

    it('should validate OTP format', () => {
      const data = {
        phone: '+919876543210',
        otp: '123456',
      };

      const result = verifyOtpSchema.safeParse(data);
      expect(result.success).toBe(true);
    });

    it('should reject OTP with letters', () => {
      const data = {
        phone: '+919876543210',
        otp: '12345a',
      };

      const result = verifyOtpSchema.safeParse(data);
      expect(result.success).toBe(false);
    });
  });
});

describe('Edge Cases', () => {
  const app = express();
  app.use(express.json());
  app.use('/auth', authRoutes);
  app.use(errorHandler);

  it('should handle concurrent registration attempts', async () => {
    mockPrisma.user.findUnique.mockResolvedValue(null);
    mockPrisma.user.create.mockResolvedValue({
      id: 'user-123',
      isVerified: false,
    });
    mockPrisma.studentProfile.create.mockResolvedValue({});
    mockPrisma.wallet.create.mockResolvedValue({});

    const registration = {
      name: 'Test User',
      email: 'concurrent@example.com',
      phone: '+919876543299',
      password: 'Test1234',
      role: 'STUDENT',
    };

    // Simulate concurrent requests
    const promises = [
      request(app).post('/auth/register').send(registration),
      request(app).post('/auth/register').send(registration),
    ];

    const results = await Promise.all(promises);
    
    // At least one should succeed, the other might conflict
    const hasSuccess = results.some(r => r.status === 201);
    const hasConflict = results.some(r => r.status === 409);
    
    expect(hasSuccess || hasConflict).toBe(true);
  });

  it('should handle rate limiting gracefully', async () => {
    // First request should succeed
    mockPrisma.user.findUnique.mockResolvedValue(null);
    mockPrisma.user.findUnique.mockResolvedValueOnce(null).mockResolvedValueOnce(null);
    mockPrisma.user.create.mockResolvedValue({
      id: 'user-123',
      isVerified: false,
    });
    mockPrisma.studentProfile.create.mockResolvedValue({});
    mockPrisma.wallet.create.mockResolvedValue({});

    // Make multiple requests (rate limited)
    const requests = Array(6).fill(null).map(() =>
      request(app)
        .post('/auth/login')
        .send({ email: 'test@example.com', password: 'Test1234' })
    );

    const results = await Promise.all(requests);
    
    // Some should be rate limited
    const has429 = results.some(r => r.status === 429);
    expect(has429).toBe(true);
  });
});
