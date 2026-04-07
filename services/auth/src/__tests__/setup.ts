// Test setup file
import { jest } from '@jest/globals';

// Set test environment
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-jwt-secret-key-for-testing';
process.env.JWT_REFRESH_SECRET = 'test-refresh-secret-key-for-testing';
process.env.REDIS_URL = 'redis://localhost:6379';
process.env.DATABASE_URL = 'postgresql://localhost:5432/eduvidya_test';

// Mock Redis for tests
jest.mock('../utils/redis', () => {
  const store = new Map<string, string>();

  return {
    initRedis: jest.fn(() => ({
      connect: jest.fn(),
      on: jest.fn(),
      quit: jest.fn(),
    })),
    getRedis: jest.fn(() => ({
      get: jest.fn(async (key: string) => store.get(key) || null),
      set: jest.fn(async (key: string, value: string) => store.set(key, value)),
      setex: jest.fn(async (key: string, _ttl: number, value: string) => store.set(key, value)),
      del: jest.fn(async (key: string) => store.delete(key)),
      exists: jest.fn(async (key: string) => (store.has(key) ? 1 : 0)),
      incr: jest.fn(async (key: string) => {
        const current = parseInt(store.get(key) || '0', 10);
        store.set(key, (current + 1).toString());
        return current + 1;
      }),
      expire: jest.fn(),
      ttl: jest.fn(),
    })),
    closeRedis: jest.fn(),
    redisOps: {
      set: jest.fn(async (key: string, value: string) => store.set(key, value)),
      get: jest.fn(async (key: string) => store.get(key) || null),
      del: jest.fn(async (key: string) => store.delete(key)),
      exists: jest.fn(async (key: string) => store.has(key)),
      incr: jest.fn(async (key: string) => {
        const current = parseInt(store.get(key) || '0', 10);
        store.set(key, (current + 1).toString());
        return current + 1;
      }),
      expire: jest.fn(),
      ttl: jest.fn(() => 300),
    },
    REDIS_KEYS: {
      OTP: (phone: string, type: string) => `auth:otp:${type}:${phone}`,
      REFRESH_TOKEN: (userId: string) => `auth:refresh:${userId}`,
      RATE_LIMIT: (id: string) => `auth:ratelimit:${id}`,
    },
    __resetStore: () => store.clear(),
  };
});

// Mock Twilio for tests
jest.mock('twilio', () => {
  return jest.fn().mockImplementation(() => ({
    messages: {
      create: jest.fn().mockResolvedValue({ sid: 'test-message-sid' }),
    },
  }));
});

// Global test timeout
jest.setTimeout(10000);

// Clear all mocks after each test
afterEach(() => {
  jest.clearAllMocks();
});
