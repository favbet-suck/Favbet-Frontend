import { Express, Request, Response } from 'express';
import { CacheEntry } from '../../types/cache';
import {
  getAllCacheKeys,
  getCachedItemCount,
  getItemFromCache
} from '../../utils/cache';

export const getItemCountInCache = (app: Express): void => {
  app.get(
    '/get-cache-item-count/x7b4gfh2kjhwdsv82c-3fwvdfew',
    async (_req: Request, res: Response) => {
      try {
        const size = await getCachedItemCount();
        const keys = await getAllCacheKeys();

        const items: Record<string, CacheEntry<boolean> | string> = {};
        for (const key of keys) {
          // eslint-disable-next-line no-await-in-loop
          const d = await getItemFromCache<CacheEntry<string>>(key, true);
          items[key] = d?.data ? { ...d, data: true } : '';
        }

        return res
          .status(200)
          .send(`NOW CACHE ITEM COUNT: ${size} ${JSON.stringify(items)}`);
      } catch (error) {
        return res
          .status(500)
          .send(
            `Error retrieving cache items: ${
              error instanceof Error ? error.message : ''
            }`
          );
      }
    }
  );
};
