import { Express, Request, Response } from 'express';
import { Url } from '../../types/types';
import { clearCache } from '../../utils/cache';

export const registerInvalidateCacheReq = (app: Express, url?: Url): void => {
  app.all(
    url || '/invalidate-cache-x7b4gfh2kjhwdsv82c-3fwvdfew',
    async (_req: Request, res: Response): Promise<void> => {
      await clearCache();
      res.status(200).send('ALL CACHE SUCCESSFULLY CLEARED');
    }
  );
};
