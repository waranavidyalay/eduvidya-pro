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
  AI_DOUBT_COUNT: (userId: string, date: string) => `ai:doubts:${userId}:${date}`,
};

export async function getDailyDoubtCount(userId: string): Promise<number> {
  const today = new Date().toISOString().split('T')[0];
  const key = REDIS_KEYS.AI_DOUBT_COUNT(userId, today);
  const count = await redis.get(key);
  return count ? parseInt(count, 10) : 0;
}

export async function incrementDailyDoubtCount(userId: string): Promise<number> {
  const today = new Date().toISOString().split('T')[0];
  const key = REDIS_KEYS.AI_DOUBT_COUNT(userId, today);

  const midnight = new Date();
  midnight.setDate(midnight.getDate() + 1);
  midnight.setHours(0, 0, 0, 0);
  const ttl = Math.floor((midnight.getTime() - Date.now()) / 1000);

  const count = await redis.incr(key);
  if (count === 1) {
    await redis.expire(key, ttl);
  }

  return count;
}

export async function getTTLForDoubtKey(userId: string): Promise<number> {
  const today = new Date().toISOString().split('T')[0];
  const key = REDIS_KEYS.AI_DOUBT_COUNT(userId, today);
  return redis.ttl(key);
}

export async function initRedis(): Promise<Redis> {
  await redis.connect();
  return redis;
}

export async function closeRedis(): Promise<void> {
  await redis.quit();
}

export default redis;
