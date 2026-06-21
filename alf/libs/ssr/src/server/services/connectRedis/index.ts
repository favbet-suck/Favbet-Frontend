import Redis from 'ioredis';
import { logger } from '../../../utils/logger';
import { FakeRedis } from './utils/fakeRedis';

interface ConnectRedisOptions {
  onConnect: () => Promise<void>;
}

export const connectRedis = ({ onConnect }: ConnectRedisOptions): void => {
  const redis =
    process.env.NODE_ENV !== 'development' ||
    import.meta.env.TURN_ON_LOCAL_REDIS === 'true'
      ? new Redis({
          port: Number(import.meta.env.SSR_REDIS_PORT) || 6379,
          host: import.meta.env.SSR_REDIS_HOST || 'localhost',
          maxRetriesPerRequest: 1,
          connectTimeout: 1000,
          ...(import.meta.env.REDIS_USER && import.meta.env.REDIS_PASS
            ? {
                username: import.meta.env.REDIS_USER,
                password: import.meta.env.REDIS_PASS,
                ...(import.meta.env.REDIS_USE_SSL === 'true' ? { tls: {} } : {})
              }
            : {})
        })
      : new FakeRedis();

  redis.on('connect', () => {
    logger.info('Successfully connected to Redis');
    global.REDIS = redis;
    onConnect();
  });

  redis.on('error', (err?: string) => {
    logger.error('Error connecting to Redis:', err);
  });
};
