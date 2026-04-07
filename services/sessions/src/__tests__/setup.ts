// Test setup file
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-jwt-secret';
process.env.REDIS_URL = 'redis://localhost:6379';
process.env.DATABASE_URL = 'postgresql://localhost:5432/eduvidya_test';

// Global test timeout
jest.setTimeout(10000);

// Clear mocks after each test
afterEach(() => {
  jest.clearAllMocks();
});
