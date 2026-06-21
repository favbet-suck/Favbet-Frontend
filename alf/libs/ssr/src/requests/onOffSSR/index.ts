import { Express, Request, Response } from 'express';
import { Url } from '../../types/types';

export const onOffSSR = (app: Express, url?: Url): void => {
  app.all(
    url || '/on-off-ssr-xsviubv7w8f234r32bc8b-3fwvdfew',
    (req: Request, res: Response): Response => {
      const { newState } = req.query;

      if (newState === 'true' || newState === 'false') {
        global.SSR_ENABLED = newState === 'true';
        return res.status(200).send(`STATE CHANGED TO: ${newState}`);
      }
      return res
        .status(400)
        .send(`STATE MUST BE "true" or "false", received: ${newState}`);
    }
  );
};
