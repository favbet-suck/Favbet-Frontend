import { Express, Request, Response } from 'express';

export const changeCacheTime = (app: Express): void => {
  app.get(
    '/change-cache-time/max-cache-diff-minutes/:maxCacheDiffMinutes/valid-cache-diff-minutes/:validCacheDiffMinutes/x7b4gfh2kjhwdsv82c-3fwvdfew',
    (req: Request, res: Response) => {
      const { maxCacheDiffMinutes, validCacheDiffMinutes } = req.params;

      const newMaxCacheDiffMilliseconds =
        Number(maxCacheDiffMinutes) * 60 * 1000;
      const newValidCacheDiffMilliseconds =
        Number(validCacheDiffMinutes) * 60 * 1000;

      global.MAX_CACHE_DIFF_MILLISECONDS = newMaxCacheDiffMilliseconds;
      global.VALID_CACHE_DIFF_MILLISECONDS = newValidCacheDiffMilliseconds;

      const cacheTimeChanged =
        global.MAX_CACHE_DIFF_MILLISECONDS === newMaxCacheDiffMilliseconds &&
        global.VALID_CACHE_DIFF_MILLISECONDS === newValidCacheDiffMilliseconds;

      return res
        .status(cacheTimeChanged ? 200 : 400)
        .send(
          `CACHE TIME ${
            cacheTimeChanged ? '' : 'NOT'
          } CHANGED!!! NOW MAX CACHE DIFF MILLISECONDS: ${global.MAX_CACHE_DIFF_MILLISECONDS}, VALID CACHE DIFF MILLISECONDS: ${global.VALID_CACHE_DIFF_MILLISECONDS}`
        );
    }
  );
};
