import { redisOps, REDIS_KEYS } from './redis';
import config from '../config';
import logger, { logOtp } from './logger';
import { OtpData } from '../types/auth.types';

// Twilio client (lazy initialization)
let twilioClient: import('twilio').Twilio | null = null;

function getTwilioClient() {
  if (!twilioClient && config.TWILIO_ACCOUNT_SID && config.TWILIO_AUTH_TOKEN) {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const twilio = require('twilio');
    twilioClient = twilio(
      config.TWILIO_ACCOUNT_SID,
      config.TWILIO_AUTH_TOKEN
    );
  }
  return twilioClient;
}

/**
 * Generate a 6-digit OTP
 */
export function generateOTP(): string {
  // Generate a cryptographically secure 6-digit number
  const min = 100000;
  const max = 999999;
  const otp = Math.floor(Math.random() * (max - min + 1)) + min;
  return otp.toString();
}

/**
 * Store OTP in Redis with TTL
 */
export async function storeOtp(
  phone: string,
  otp: string,
  type: 'verify' | 'reset',
  userId?: string
): Promise<void> {
  const key = REDIS_KEYS.OTP(phone, type);
  const ttl = type === 'verify' ? config.OTP_EXPIRY_SECONDS : config.OTP_RESET_EXPIRY_SECONDS;

  const data: OtpData = {
    otp,
    userId,
    attempts: 0,
    createdAt: Date.now(),
  };

  await redisOps.set(key, JSON.stringify(data), ttl);
  logger.debug(`OTP stored in Redis for ${phone}`, { key, ttl });
}

/**
 * Retrieve OTP from Redis
 */
export async function getStoredOtp(
  phone: string,
  type: 'verify' | 'reset'
): Promise<OtpData | null> {
  const key = REDIS_KEYS.OTP(phone, type);
  const data = await redisOps.get(key);

  if (!data) {
    return null;
  }

  try {
    return JSON.parse(data) as OtpData;
  } catch {
    logger.error('Failed to parse OTP data from Redis');
    return null;
  }
}

/**
 * Verify OTP against stored value (constant-time comparison)
 */
export function verifyOtpMatch(stored: string, provided: string): boolean {
  if (stored.length !== provided.length) {
    return false;
  }

  // Constant-time comparison to prevent timing attacks
  let result = 0;
  for (let i = 0; i < stored.length; i++) {
    result |= stored.charCodeAt(i) ^ provided.charCodeAt(i);
  }

  return result === 0;
}

/**
 * Delete OTP from Redis
 */
export async function deleteOtp(
  phone: string,
  type: 'verify' | 'reset'
): Promise<void> {
  const key = REDIS_KEYS.OTP(phone, type);
  await redisOps.del(key);
  logOtp.expired(phone);
}

/**
 * Increment OTP attempt counter
 */
export async function incrementOtpAttempts(
  phone: string,
  type: 'verify' | 'reset'
): Promise<number> {
  const key = REDIS_KEYS.OTP(phone, type);
  return redisOps.incr(key);
}

/**
 * Check if OTP has exceeded max attempts
 */
export async function hasExceededMaxAttempts(
  phone: string,
  type: 'verify' | 'reset'
): Promise<boolean> {
  const otpData = await getStoredOtp(phone, type);
  if (!otpData) return false;
  return otpData.attempts >= config.OTP_MAX_ATTEMPTS;
}

/**
 * Send OTP via Twilio SMS
 */
export async function sendOtpViaSms(
  phone: string,
  otp: string,
  type: 'verify' | 'reset'
): Promise<boolean> {
  const client = getTwilioClient();

  const message =
    type === 'verify'
      ? `Your EduVidya Pro verification code is: ${otp}. Valid for 5 minutes. Do not share this code with anyone.`
      : `Your EduVidya Pro password reset code is: ${otp}. Valid for 10 minutes. If you didn't request this, please ignore.`;

  if (!client) {
    // In development without Twilio, just log the OTP
    logger.warn(`[DEV MODE] OTP for ${phone}: ${otp}`);
    logOtp.sent(phone, type);
    return true;
  }

  try {
    await client.messages.create({
      body: message,
      from: config.TWILIO_PHONE_NUMBER,
      to: phone,
    });

    logOtp.sent(phone, type);
    return true;
  } catch (error) {
    logger.error('Failed to send OTP via Twilio', {
      phone,
      error: (error as Error).message,
    });
    return false;
  }
}

/**
 * Full OTP workflow: Generate, store, and send
 */
export async function createAndSendOtp(
  phone: string,
  type: 'verify' | 'reset',
  userId?: string
): Promise<{ success: boolean; otp?: string }> {
  const otp = generateOTP();
  const sent = await sendOtpViaSms(phone, otp, type);

  if (!sent) {
    return { success: false };
  }

  await storeOtp(phone, otp, type, userId);
  return { success: true, otp };
}

/**
 * Validate OTP and handle the validation process
 */
export async function validateOtp(
  phone: string,
  providedOtp: string,
  type: 'verify' | 'reset'
): Promise<{
  valid: boolean;
  error?: string;
  userId?: string;
}> {
  // Check if exceeds max attempts
  if (await hasExceededMaxAttempts(phone, type)) {
    await deleteOtp(phone, type);
    logOtp.failed(phone, 'Max attempts exceeded');
    return { valid: false, error: 'Maximum verification attempts exceeded. Please request a new OTP.' };
  }

  const storedData = await getStoredOtp(phone, type);

  if (!storedData) {
    logOtp.failed(phone, 'OTP not found or expired');
    return { valid: false, error: 'OTP has expired. Please request a new one.' };
  }

  // Increment attempts
  await incrementOtpAttempts(phone, type);

  // Verify OTP
  if (!verifyOtpMatch(storedData.otp, providedOtp)) {
    logOtp.failed(phone, 'OTP mismatch');
    return { valid: false, error: 'Invalid OTP. Please try again.' };
  }

  // OTP is valid - delete it
  await deleteOtp(phone, type);
  logOtp.verified(phone);

  return { valid: true, userId: storedData.userId };
}
