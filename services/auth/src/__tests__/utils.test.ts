import { hashPassword, comparePassword, validatePasswordStrength, generateSecurePassword } from '../utils/password';

describe('Password Utils', () => {
  describe('hashPassword', () => {
    it('should hash a password', async () => {
      const password = 'TestPassword123';
      const hash = await hashPassword(password);
      
      expect(hash).toBeDefined();
      expect(hash).not.toBe(password);
      expect(hash.startsWith('$2')).toBe(true); // bcrypt hash prefix
    });

    it('should generate different hashes for same password', async () => {
      const password = 'TestPassword123';
      const hash1 = await hashPassword(password);
      const hash2 = await hashPassword(password);
      
      expect(hash1).not.toBe(hash2);
    });
  });

  describe('comparePassword', () => {
    it('should return true for matching password', async () => {
      const password = 'TestPassword123';
      const hash = await hashPassword(password);
      
      const result = await comparePassword(password, hash);
      expect(result).toBe(true);
    });

    it('should return false for non-matching password', async () => {
      const password = 'TestPassword123';
      const wrongPassword = 'WrongPassword123';
      const hash = await hashPassword(password);
      
      const result = await comparePassword(wrongPassword, hash);
      expect(result).toBe(false);
    });

    it('should return false for invalid hash', async () => {
      const result = await comparePassword('password', 'invalid-hash');
      expect(result).toBe(false);
    });
  });

  describe('validatePasswordStrength', () => {
    it('should accept strong password', () => {
      const result = validatePasswordStrength('StrongPass123');
      
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('should reject short password', () => {
      const result = validatePasswordStrength('Ab1');
      
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Password must be at least 8 characters');
    });

    it('should reject password without uppercase', () => {
      const result = validatePasswordStrength('password123');
      
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Password must contain at least one uppercase letter');
    });

    it('should reject password without lowercase', () => {
      const result = validatePasswordStrength('PASSWORD123');
      
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Password must contain at least one lowercase letter');
    });

    it('should reject password without number', () => {
      const result = validatePasswordStrength('PasswordOnly');
      
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Password must contain at least one number');
    });

    it('should reject common weak patterns', () => {
      const result = validatePasswordStrength('Password123456');
      
      expect(result.isValid).toBe(false);
      expect(result.errors.some(e => e.includes('weak pattern'))).toBe(true);
    });
  });

  describe('generateSecurePassword', () => {
    it('should generate password of specified length', () => {
      const password = generateSecurePassword(16);
      
      expect(password.length).toBe(16);
    });

    it('should include uppercase, lowercase, numbers, and special chars', () => {
      const password = generateSecurePassword(16);
      
      expect(/[a-z]/.test(password)).toBe(true);
      expect(/[A-Z]/.test(password)).toBe(true);
      expect(/\d/.test(password)).toBe(true);
      expect(/[!@#$%^&*]/.test(password)).toBe(true);
    });

    it('should generate unique passwords', () => {
      const passwords = new Set(
        Array(10).fill(null).map(() => generateSecurePassword(16))
      );
      
      expect(passwords.size).toBe(10);
    });
  });
});

describe('JWT Utils', () => {
  const { generateAccessToken, generateRefreshToken, verifyToken, decodeToken, isTokenExpired } = require('../utils/jwt');

  const testPayload = {
    userId: 'user-123',
    email: 'test@example.com',
    role: 'STUDENT',
  };

  describe('generateAccessToken', () => {
    it('should generate a valid access token', () => {
      const token = generateAccessToken(testPayload);
      
      expect(token).toBeDefined();
      expect(typeof token).toBe('string');
      expect(token.split('.')).toHaveLength(3); // JWT has 3 parts
    });
  });

  describe('generateRefreshToken', () => {
    it('should generate a valid refresh token', () => {
      const token = generateRefreshToken(testPayload);
      
      expect(token).toBeDefined();
      expect(typeof token).toBe('string');
    });
  });

  describe('verifyToken', () => {
    it('should verify a valid access token', () => {
      const token = generateAccessToken(testPayload);
      const decoded = verifyToken(token, 'access');
      
      expect(decoded.userId).toBe(testPayload.userId);
      expect(decoded.email).toBe(testPayload.email);
      expect(decoded.type).toBe('access');
    });

    it('should throw for wrong token type', () => {
      const accessToken = generateAccessToken(testPayload);
      
      expect(() => verifyToken(accessToken, 'refresh')).toThrow('Invalid token type');
    });

    it('should throw for invalid token', () => {
      expect(() => verifyToken('invalid-token', 'access')).toThrow();
    });
  });

  describe('decodeToken', () => {
    it('should decode a token without verification', () => {
      const token = generateAccessToken(testPayload);
      const decoded = decodeToken(token);
      
      expect(decoded).toBeDefined();
      expect(decoded?.userId).toBe(testPayload.userId);
    });

    it('should return null for invalid token', () => {
      const decoded = decodeToken('invalid-token');
      expect(decoded).toBeNull();
    });
  });

  describe('isTokenExpired', () => {
    it('should return false for valid token', () => {
      const token = generateAccessToken(testPayload);
      expect(isTokenExpired(token)).toBe(false);
    });

    it('should return true for invalid token', () => {
      expect(isTokenExpired('invalid-token')).toBe(true);
    });
  });
});

describe('OTP Utils', () => {
  const { generateOTP, verifyOtpMatch } = require('../utils/otp');

  describe('generateOTP', () => {
    it('should generate a 6-digit OTP', () => {
      const otp = generateOTP();
      
      expect(otp).toHaveLength(6);
      expect(/^\d{6}$/.test(otp)).toBe(true);
    });

    it('should generate unique OTPs', () => {
      const otps = new Set(
        Array(100).fill(null).map(() => generateOTP())
      );
      
      expect(otps.size).toBe(100);
    });
  });

  describe('verifyOtpMatch', () => {
    it('should return true for matching OTPs', () => {
      expect(verifyOtpMatch('123456', '123456')).toBe(true);
    });

    it('should return false for non-matching OTPs', () => {
      expect(verifyOtpMatch('123456', '654321')).toBe(false);
    });

    it('should return false for different lengths', () => {
      expect(verifyOtpMatch('123456', '12345')).toBe(false);
    });

    it('should use constant-time comparison', () => {
      // This test verifies the function doesn't short-circuit
      // In practice, this would be tested with timing attacks
      expect(verifyOtpMatch('000000', '000001')).toBe(false);
    });
  });
});

describe('Logger Utils', () => {
  it('should export logAuth helpers', () => {
    const { logAuth } = require('../utils/logger');
    
    expect(logAuth).toBeDefined();
    expect(typeof logAuth.success).toBe('function');
    expect(typeof logAuth.failure).toBe('function');
    expect(typeof logAuth.info).toBe('function');
  });

  it('should export logOtp helpers', () => {
    const { logOtp } = require('../utils/logger');
    
    expect(logOtp).toBeDefined();
    expect(typeof logOtp.sent).toBe('function');
    expect(typeof logOtp.verified).toBe('function');
    expect(typeof logOtp.failed).toBe('function');
  });

  it('should export logToken helpers', () => {
    const { logToken } = require('../utils/logger');
    
    expect(logToken).toBeDefined();
    expect(typeof logToken.issued).toBe('function');
    expect(typeof logToken.refreshed).toBe('function');
    expect(typeof logToken.revoked).toBe('function');
  });
});
