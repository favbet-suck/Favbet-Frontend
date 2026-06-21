import { Express } from 'express';

export const cpuLoad = (app: Express): void => {
  app.get('/cpu-load', (_req, res) =>
    res.json({ cpuUsage: `${global.CPU_USAGE_PERCENTAGE}%` })
  );
};
