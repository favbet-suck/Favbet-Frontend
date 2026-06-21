import { Express, NextFunction, Request, Response } from 'express';
import { Markup } from '../../types/types';

export const setupDisableSSRMiddleware = (
  app: Express,
  markup: Markup
): void => {
  app.use((_req: Request, res: Response, next: NextFunction) => {
    if (global.SSR_ENABLED) {
      return next();
    }
    return res.status(200).send(markup);
  });
};
