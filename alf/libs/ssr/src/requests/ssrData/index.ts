import { Express, Request, Response } from 'express';
import { getActualTranslations } from '../../server/utils/getActualTranslations';
import { getItemFromCache } from '../../utils/cache';
import { logger } from '../../utils/logger';

export const ssrData = (app: Express): void => {
  app.get('/ssr/data/:cachingKey', async (req: Request, res: Response) => {
    const { cachingKey } = req.params;
    const lang = cachingKey.substring(0, 2);
    const url = decodeURIComponent(req.url);
    let data = await getItemFromCache<string>(`/${cachingKey}`);
    if (data && lang) {
      const translations = await getActualTranslations({ lang });
      if (translations) {
        data += translations;
      }
    }

    if (data) {
      res.setHeader('Content-Type', 'application/javascript');
      res.header('Cache-Control', 'max-age=2592000000');
      return res.status(200).send(data);
    }
    logger.error(
      `REQUEST: ${url}. No valid response in cache. No found valid SSR data.`
    );
    return res.status(400).end();
  });
};
