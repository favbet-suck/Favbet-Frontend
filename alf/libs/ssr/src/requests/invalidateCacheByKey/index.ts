import { Express, Request, Response } from 'express';
import { Url } from '../../types/types';
import { removeFromCache } from '../../utils/cache';

export const registerInvalidateCacheByKeyReq = (
  app: Express,
  url?: Url
): void => {
  app.all(
    url || '/invalidate-cache-by-key-dfh34tt5ykjhwdsv82c-3fwvdfew',
    async (req: Request, res: Response): Promise<Response> => {
      if (!req.query.key) {
        return res.status(400).end();
      }

      const keys = Array.isArray(req.query.key)
        ? req.query.key
        : [req.query.key];

      await Promise.all(keys.map((key) => removeFromCache(String(key))));

      return res.status(200).end();
    }
  );
};
