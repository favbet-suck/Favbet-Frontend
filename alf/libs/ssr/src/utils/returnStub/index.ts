import { Response } from 'express';
import { Markup } from '../../types/types';

export const returnStub = (res: Response, markup: Markup): Response => {
  res.header('Cache-Control', 'no-cache, no-store, must-revalidate');
  if (global.IS_LOCALHOST) {
    return res.status(500).send(markup);
  }
  return res.status(501).end();
};
