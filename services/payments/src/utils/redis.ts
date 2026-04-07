import Redis from 'ioredis';
import config from '../config';
import logger from './logger';

const redis = new Redis(config.REDIS_URL, {
  maxRetriesPerRequest: 3,
  retryDelayOnFailover: 100,
  lazyConnect: true,
});

redis.on('error', (err) => {
  logger.error('Redis error', { error: err.message });
});

redis.on('connect', () => {
  logger.info('Redis connected');
});

export const REDIS_KEYS = {
  PAYMENT_WEBHOOK_PROCESSED: (eventId: string) => `payment:webhook:${eventId}`,
  PAYMENT_IDEMPOTENCY: (orderId: string) => `payment:idempotency:${orderId}`,
  SUBSCRIPTION_WEBHOOK_PROCESSED: (eventId: string) => `subscription:webhook:${eventId}`,
};

export const REDIS_TTL = {
  WEBHOOK_PROCESSED: 7 * 24 * 60 * 60,
  IDEMPOTENCY: 24 * 60 * 60,
};

export async function checkWebhookProcessed(eventId: string): Promise<boolean> {
  const key = REDIS_KEYS.PAYMENT_WEBHOOK_PROCESSED(eventId);
  const exists = await redis.exists(key);
  return exists === 1;
}

export async function markWebhookProcessed(eventId: string): Promise<void> {
  const key = REDIS_KEYS.PAYMENT_WEBHOOK_PROCESSED(eventId);
  await redis.set(key, '1', 'EX', REDIS_TTL.WEBHOOK_PROCESSED);
}

export async function checkIdempotencyKey(orderId: string): Promise<string | null> {
  const key = REDIS_KEYS.PAYMENT_IDEMPOTENCY(orderId);
  return redis.get(key);
}

export async function setIdempotencyKey(orderId: string, value: string): Promise<void> {
  const key = REDIS_KEYS.PAYMENT_IDEMPOTENCY(orderId);
  await redis.set(key, value, 'EX', REDIS_TTL.IDEMPOTENCY);
}

export async function initRedis(): Promise<Redis> {
  await redis.connect();
  return redis;
}

export async function closeRedis(): Promise<void> {
  await redis.quit();
}

export default redis;
