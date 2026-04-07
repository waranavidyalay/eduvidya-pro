import dotenv from 'dotenv';

dotenv.config();

const config = {
  NODE_ENV: (process.env.NODE_ENV || 'development') as 'development' | 'production' | 'test',
  PORT: parseInt(process.env.PORT || '3004', 10),

  DATABASE_URL: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/eduvidya',

  CORS_ORIGINS: process.env.CORS_ORIGINS?.split(',') || ['http://localhost:3000'],

  JWT_SECRET: process.env.JWT_SECRET || 'your-jwt-secret',
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || 'your-jwt-refresh-secret',

  ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY || '',
  ANTHROPIC_MODEL: process.env.ANTHROPIC_MODEL || 'claude-sonnet-4-20250514',
  ANTHROPIC_MAX_TOKENS: parseInt(process.env.ANTHROPIC_MAX_TOKENS || '1000', 10),
  ANTHROPIC_TIMEOUT: parseInt(process.env.ANTHROPIC_TIMEOUT || '30000', 10),

  REDIS_URL: process.env.REDIS_URL || 'redis://localhost:6379',

  FREE_DAILY_DOUBT_LIMIT: 5,
  PREMIUM_PLANS: ['PREMIUM', 'COMPETITIVE'] as const,
};

export default config;

export const CORS_OPTIONS = {
  origin: config.CORS_ORIGINS,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
};

export const AI_RATE_LIMITS = {
  FREE: 5,
  BASIC: -1,
  STANDARD: -1,
  PREMIUM: -1,
  COMPETITIVE: -1,
};

export const BOARD_CURRICULUM = {
  CBSE: 'NCERT',
  ICSE: 'ICSE',
  SSC: 'Maharashtra State Board',
  HSC: 'Maharashtra State Board',
  STATE_BOARD: 'State Board',
};

export const SUPPORTED_LANGUAGES = ['ENGLISH', 'HINDI', 'MARATHI'] as const;
