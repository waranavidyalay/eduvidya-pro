import Redis from 'ioredis';
import config from '../config';
import logger from './logger';

let redis: Redis | null = null;

/**
 * Initialize Redis connection
 */
export function initRedis(): Redis {
  if (redis) {
    return redis;
  }

  try {
    redis = new Redis(config.REDIS_URL, {
      maxRetriesPerRequest: 3,
      retryDelayOnFailover: 100,
      lazyConnect: true,
      showFriendlyErrorStack: config.NODE_ENV !== 'production',
    });

    redis.on('connect', () => {
      logger.info('Redis connected successfully');
    });

    redis.on('error', (error) => {
      logger.error('Redis connection error', { error: error.message });
    });

    redis.on('close', () => {
      logger.warn('Redis connection closed');
    });

    return redis;
  } catch (error) {
    logger.error('Failed to initialize Redis', { error });
    throw error;
  }
}

/**
 * Get Redis instance
 */
export function getRedis(): Redis {
  if (!redis) {
    return initRedis();
  }
  return redis;
}

/**
 * Close Redis connection
 */
export async function closeRedis(): Promise<void> {
  if (redis) {
    await redis.quit();
    redis = null;
    logger.info('Redis connection closed gracefully');
  }
}

// Redis key prefixes
export const REDIS_KEYS = {
  OTP: (phone: string, type: 'verify' | 'reset') => `auth:otp:${type}:${phone}`,
  REFRESH_TOKEN: (userId: string) => `auth:refresh:${userId}`,
  RATE_LIMIT: (identifier: string) => `auth:ratelimit:${identifier}`,
  USER_SESSIONS: (userId: string) => `auth:sessions:${userId}`,
};

// Generic Redis operations
export const redisOps = {
  /**
   * Set a value with optional expiry
   */
  async set(key: string, value: string, ttlSeconds?: number): Promise<void> {
    const client = getRedis();
    if (ttlSeconds) {
      await client.setex(key, ttlSeconds, value);
    } else {
      await client.set(key, value);
    }
  },

  /**
   * Get a value
   */
  async get(key: string): Promise<string | null> {
    const client = getRedis();
    return client.get(key);
  },

  /**
   * Delete a key
   */
  async del(key: string): Promise<void> {
    const client = getRedis();
    await client.del(key);
  },

  /**
   * Check if key exists
   */
  async exists(key: string): Promise<boolean> {
    const client = getRedis();
    const result = await client.exists(key);
    return result === 1;
  },

  /**
   * Increment a counter
   */
  async incr(key: string): Promise<number> {
    const client = getRedis();
    return client.incr(key);
  },

  /**
   * Set expiry on a key
   */
  async expire(key: string, ttlSeconds: number): Promise<void> {
    const client = getRedis();
    await client.expire(key, ttlSeconds);
  },

  /**
   * Get TTL of a key
   */
  async ttl(key: string): Promise<number> {
    const client = getRedis();
    return client.ttl(key);
  },
};

export default getRedis;
