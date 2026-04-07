import dotenv from 'dotenv';

dotenv.config();

export const config = {
  // Server
  PORT: parseInt(process.env.PORT || '4002', 10),
  NODE_ENV: process.env.NODE_ENV || 'development',

  // Database
  DATABASE_URL: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/eduvidya',

  // Redis
  REDIS_URL: process.env.REDIS_URL || 'redis://localhost:6379',

  // JWT (for auth verification)
  JWT_SECRET: process.env.JWT_SECRET || 'your-jwt-secret',

  // Agora.io
  AGORA_APP_ID: process.env.AGORA_APP_ID || '',
  AGORA_APP_CERTIFICATE: process.env.AGORA_APP_CERTIFICATE || '',

  // Razorpay
  RAZORPAY_KEY_ID: process.env.RAZORPAY_KEY_ID || '',
  RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET || '',
  RAZORPAY_WEBHOOK_SECRET: process.env.RAZORPAY_WEBHOOK_SECRET || '',

  // Twilio
  TWILIO_ACCOUNT_SID: process.env.TWILIO_ACCOUNT_SID || '',
  TWILIO_AUTH_TOKEN: process.env.TWILIO_AUTH_TOKEN || '',
  TWILIO_PHONE_NUMBER: process.env.TWILIO_PHONE_NUMBER || '',

  // WhatsApp
  WHATSAPP_BUSINESS_API: process.env.WHATSAPP_BUSINESS_API || '',
  WHATSAPP_PHONE_NUMBER: process.env.WHATSAPP_PHONE_NUMBER || '',

  // AWS S3
  AWS_ACCESS_KEY: process.env.AWS_ACCESS_KEY || '',
  AWS_SECRET_KEY: process.env.AWS_SECRET_KEY || '',
  AWS_REGION: process.env.AWS_REGION || 'ap-south-1',
  AWS_BUCKET: process.env.AWS_BUCKET || 'eduvidya-sessions',

  // Session Settings
  CANCELLATION_FREE_HOURS: 4,
  CANCELLATION_FEE_PAISAS: 5000, // INR 50
  TUTOR_COMMISSION_RATE: 0.85, // 85% to tutor
  SESSION_XP_REWARD: 50, // XP per completed session

  // Agora Token Expiry
  AGORA_TOKEN_EXPIRY_BUFFER_MINUTES: 30,
  AGORA_MAX_TOKEN_EXPIRY_SECONDS: 3600, // 1 hour

  // CORS
  CORS_ORIGINS: process.env.CORS_ORIGINS?.split(',') || ['http://localhost:3000'],
};

export default config;
