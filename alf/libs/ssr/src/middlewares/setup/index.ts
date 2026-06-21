import cookieParser from 'cookie-parser';
import { Express } from 'express';
import httpContext from 'express-http-context';
import setupProxy from '../../../../../config/webpack/setupProxy.cjs';
import { Markup } from '../../types/types';
import { setupDisableSSRMiddleware } from '../disableSSR';
import { setupStaticMiddlewares } from '../static';

export const setupMiddlewares = (app: Express, markup: Markup): void => {
  app.use(cookieParser());
  app.use(httpContext.middleware);

  if (import.meta.env.IS_SSR_PROXY_ENABLED === 'true') {
    setupProxy(null, { app });
    setupStaticMiddlewares(app);
  }

  setupDisableSSRMiddleware(app, markup);
};
