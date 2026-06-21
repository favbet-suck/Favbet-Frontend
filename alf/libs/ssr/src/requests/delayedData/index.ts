import { Express, Request, Response } from 'express';

export const delayedData = (app: Express): void => {
  app.get('/delayed-data', (_req: Request, res: Response) => {
    setTimeout(() => {
      return res
        .status(200)
        .send({ message: 'Data, after 1 minute of waiting' });
    }, 60000);
  });
};
