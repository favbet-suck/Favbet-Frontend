import { Express, Request, Response } from 'express';
import { Url } from '../../types/types';
import { logger } from '../../utils/logger';

const VALID_LOG_LEVELS: string[] = ['error', 'info', 'debug'];

export const registerOnChangeLogLevel = (app: Express, url?: Url): void => {
  app.get(
    url || '/level/:level/x7b4gfh2kjhwdsv82c-3fwvdfew',
    (req: Request, res: Response) => {
      const { level } = req.params;

      if (VALID_LOG_LEVELS.includes(level)) {
        logger.level = level;
        return res
          .status(200)
          .send(`LOGLEVEL SUCCESSFULLY CHANGED TO: ${level}`);
      }

      return res
        .status(400)
        .send('ERROR LOGLEVEL NOT CHANGED, INVALID LOGLEVEL!!!');
    }
  );
};
