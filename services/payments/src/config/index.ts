import dotenv from 'dotenv';

dotenv.config();

const config = {
  NODE_ENV: (process.env.NODE_ENV || 'development') as 'development' | 'production' | 'test',
  PORT: parseInt(process.env.PORT || '3003', 10),

  DATABASE_URL: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/eduvidya',

  CORS_ORIGINS: process.env.CORS_ORIGINS?.split(',') || ['http://localhost:3000'],

  JWT_SECRET: process.env.JWT_SECRET || 'your-jwt-secret',
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || 'your-jwt-refresh-secret',

  RAZORPAY_KEY_ID: process.env.RAZORPAY_KEY_ID || '',
  RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET || '',
  RAZORPAY_WEBHOOK_SECRET: process.env.RAZORPAY_WEBHOOK_SECRET || '',

  SENDGRID_API_KEY: process.env.SENDGRID_API_KEY || '',
  SENDGRID_FROM_EMAIL: process.env.SENDGRID_FROM_EMAIL || 'billing@eduvidyapro.com',
  SENDGRID_FROM_NAME: process.env.SENDGRID_FROM_NAME || 'EduVidya Pro',

  WHATSAPP_API_URL: process.env.WHATSAPP_API_URL || '',
  WHATSAPP_API_TOKEN: process.env.WHATSAPP_API_TOKEN || '',
  WHATSAPP_PHONE_NUMBER: process.env.WHATSAPP_PHONE_NUMBER || '',

  AWS_ACCESS_KEY_ID: process.env.AWS_ACCESS_KEY_ID || '',
  AWS_SECRET_ACCESS_KEY: process.env.AWS_SECRET_ACCESS_KEY || '',
  AWS_REGION: process.env.AWS_REGION || 'ap-south-1',
  AWS_S3_BUCKET: process.env.AWS_S3_BUCKET || 'eduvidya-invoices',

  REDIS_URL: process.env.REDIS_URL || 'redis://localhost:6379',

  PLATFORM_NAME: 'EduVidya Pro',
  PLATFORM_EMAIL: 'support@eduvidyapro.com',
  PLATFORM_PHONE: '+91-9876543210',
  PLATFORM_ADDRESS: 'Shree Warana Vidyalaya, Warananagar, Kolhapur, Maharashtra 416113',

  GST_PERCENT: 18,
  PLATFORM_COMMISSION_PERCENT: 15,
};

export default config;

export const CORS_OPTIONS = {
  origin: config.CORS_ORIGINS,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'X-Razorpay-Signature'],
};
