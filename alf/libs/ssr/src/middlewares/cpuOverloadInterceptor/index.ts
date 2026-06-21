import { Express, NextFunction, Request, Response } from 'express';
import httpContext from 'express-http-context';
import { RESPONSE_TYPES } from '../../constants';
import { Markup } from '../../types/types';
import { isFileUrl } from '../../utils/isFileUrl';
import { logger } from '../../utils/logger';
import { returnStub } from '../../utils/returnStub';

interface CpuOverloadInterceptorProps {
  app: Express;
  markup: Markup;
}

export const cpuOverloadInterceptor = ({
  app,
  markup
}: CpuOverloadInterceptorProps) => {
  app.use(
    async (
      req: Request,
      res: Response,
      next: NextFunction
    ): Promise<Response | void> => {
      const url = decodeURIComponent(req.url);
      const ifFile = isFileUrl(url);
      if (ifFile) {
        return res.sendStatus(404).end();
      }
      httpContext.set('url', url);

      logger.info(
        `SSR server login: Request processing initiated. URL: ${url}. Response type: ${RESPONSE_TYPES.SSR_SERVER_LOGIN}`
      );

      if (global.CPU_USAGE_PERCENTAGE > 70) {
        logger.info(
          `The CPU load is at ${global.CPU_USAGE_PERCENTAGE}%, hence a stub was returned. URL: ${url}. Response type: ${RESPONSE_TYPES.CPU_OVERLOAD}`
        );
        return returnStub(res, markup);
      }
      return next();
    }
  );
};
