import { Express, Request, Response } from 'express';
import { getActiveHandlesAndRequests } from '../../utils/getActiveHandlesAndRequests';
import { logger } from '../../utils/logger';

const REDIS_TIMEOUT = 1000; // 1 second timeout for Redis ping

export const healthcheck = (app: Express): void => {
  app.get('/internal/ssr/health', async (_req: Request, res: Response) => {
    try {
      // Check Redis connection with timeout
      if (!global.REDIS) {
        throw new Error('Redis not initialized');
      }
      let redisTimeoutId: NodeJS.Timeout | undefined;
      const redisPingPromise = global.REDIS.ping();
      const timeoutPromise = new Promise<string>((_, reject) => {
        redisTimeoutId = setTimeout(() => {
          reject(new Error('Redis ping timeout'));
        }, REDIS_TIMEOUT);
      });

      await Promise.race([redisPingPromise, timeoutPromise]);
      if (redisTimeoutId) {
        clearTimeout(redisTimeoutId);
      }

      logger.info(`Healthcheck:${getActiveHandlesAndRequests()}.`);
      return res.sendStatus(200);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      logger.error(
        `Healthcheck failed: ${errorMessage}. ${getActiveHandlesAndRequests()}.`
      );
      return res.sendStatus(500);
    }
  });
};
