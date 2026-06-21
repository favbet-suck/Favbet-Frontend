import express, { Request, Response } from 'express';
import promClient from 'prom-client';
import { logger } from '../../../utils/logger';

promClient.collectDefaultMetrics();

const metricsApp = express();

metricsApp.get('/metrics', async (_req: Request, res: Response) => {
  res.set('Content-Type', promClient.register.contentType);
  try {
    const metrics = await promClient.register.metrics();
    res.end(metrics);
  } catch (err) {
    if (err instanceof Error) {
      res.status(500).send(err.message);
    } else {
      res.status(500).send('An unknown error occurred.');
    }
  }
});

export const connectPromClient = (port: number): void => {
  metricsApp.listen(port, () => {
    logger.info(`Metrics available at http://localhost:${port}/metrics`);
  });
};
