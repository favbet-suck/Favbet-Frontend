import { Express, Request, Response } from 'express';
import { logger } from '../../utils/logger';

const createStatusResponse = (isAvailable: boolean) => ({
  status: isAvailable ? 'success' : 'error',
  data: {
    dependencies: [
      {
        type: 'service',
        app: 'tars',
        name: 'readiness_probe',
        available: isAvailable
      }
    ]
  }
});

export const status = (app: Express): void => {
  app.get('/internal/ssr/status', (_req: Request, res: Response) => {
    try {
      const hasDesktopSettings = Boolean(global.ACTUAL_SITE_SETTINGS?.desktop);
      const hasMobileSettings = Boolean(global.ACTUAL_SITE_SETTINGS?.mobile);

      if (!hasDesktopSettings || !hasMobileSettings) {
        logger.error(
          `Status check failed: Missing site settings. Desktop: ${hasDesktopSettings}, Mobile: ${hasMobileSettings}`
        );
        return res.status(500).json(createStatusResponse(false));
      }

      logger.info(`Status check passed`);
      return res.status(200).json(createStatusResponse(true));
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      logger.error(`Status check failed: ${errorMessage}`);

      return res.status(500).json(createStatusResponse(false));
    }
  });
};
