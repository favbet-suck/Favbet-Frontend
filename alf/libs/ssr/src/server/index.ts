import 'regenerator-runtime/runtime.js';

import { config } from 'dotenv';
import express, { Express } from 'express';
import path from 'path';
import { affiliateLinkDetect } from '../middlewares/affiliateLinkDetect';
import { cpuOverloadInterceptor } from '../middlewares/cpuOverloadInterceptor';
import { languageDefinition } from '../middlewares/languageDefinition';
import { pageValidation } from '../middlewares/pageValidation';
import { setupMiddlewares } from '../middlewares/setup';
import { changeCacheTime } from '../requests/changeCacheTime';
import { cpuLoad } from '../requests/cpuLoad';
import { delayedData } from '../requests/delayedData';
import { getItemCountInCache } from '../requests/getItemCountInCache';
import { handleRequest } from '../requests/handleRequest';
import { healthcheck } from '../requests/healthcheck';
import { registerInvalidateCacheReq } from '../requests/invalidateCache';
import { registerInvalidateCacheByKeyReq } from '../requests/invalidateCacheByKey';
import { onOffSSR } from '../requests/onOffSSR';
import { registerOnChangeLogLevel } from '../requests/registerOnChangeLogLevel';
import { ssrData } from '../requests/ssrData';
import { status } from '../requests/status';
import { ServerProps } from '../types/types';
import { logger } from '../utils/logger';
import { connectPromClient } from './services/connectPromClient';
import { connectRedis } from './services/connectRedis';
import { gracefulShutdownListener } from './services/gracefulShutdownListener';
import { loadInitialSiteSettings } from './services/loadInitialSiteSettings';
import { updateCpuUsage } from './services/updateCpuUsage';
import { generateMarkups } from './utils/generateMarkups';

const IS_DEVELOPMENT = process.env.NODE_ENV === 'development';

if (IS_DEVELOPMENT) {
  config({
    path: path.resolve(import.meta.env.PWD || '', './.env.development')
  });
} else {
  config({
    path: path.resolve(import.meta.env.PWD || '', './.env.production')
  });
}
config();

const PORT = import.meta.env.SSR_PORT || 3000;
const METRICS_PORT = Number(import.meta.env.METRICS_PORT) || 9201;

global.ACTUAL_SITE_SETTINGS = {};
global.ACTUAL_TRANSLATIONS = {};
global.ACTUAL_PROMOTIONS_IDS = null;
global.CPU_USAGE_PERCENTAGE = 0;

export const server = async ({
  FALLBACK_SITE_SETTINGS,
  ...props
}: ServerProps) => {
  global.SSR_ENABLED = true;
  global.MAX_CACHE_DIFF_MILLISECONDS =
    (Number(import.meta.env.MAX_CACHE_DIFF_MINUTES) || 240) * 60 * 1000;
  global.VALID_CACHE_DIFF_MILLISECONDS =
    (Number(import.meta.env.VALID_CACHE_DIFF_MINUTES) || 10) * 60 * 1000;
  global.VALID_CACHE_DIFF_MILLISECONDS_ON_ERROR =
    (Number(import.meta.env.VALID_CACHE_DIFF_MINUTES_ON_ERROR) || 1) *
    60 *
    1000;
  global.IS_LOCALHOST = import.meta.env.PROXY_DOMAIN === 'localhost';
  global.SSR_REDIS_KEY_PREFIX = import.meta.env.SSR_REDIS_KEY_PREFIX || '';

  logger.level = import.meta.env.LOG_LEVEL || 'info';
  connectRedis({
    onConnect: () => loadInitialSiteSettings(FALLBACK_SITE_SETTINGS)
  });
  connectPromClient(METRICS_PORT);

  const app: Express = express();

  app.disable('x-powered-by');

  const { markup, ssrMarkup } = generateMarkups();
  onOffSSR(app, import.meta.env.DISABLE_SSR_URL || '');
  setupMiddlewares(app, markup);

  // requests
  if (IS_DEVELOPMENT) {
    // Cache management
    changeCacheTime(app);
    getItemCountInCache(app);
    registerInvalidateCacheReq(app, import.meta.env.INVALIDATE_CACHE_URL || '');
    registerInvalidateCacheByKeyReq(
      app,
      import.meta.env.INVALIDATE_CACHE_BY_KEY_URL || ''
    );
  }

  registerOnChangeLogLevel(app, import.meta.env.DISABLE_SSR_URL || '');

  cpuLoad(app);
  healthcheck(app);
  status(app);
  ssrData(app);
  delayedData(app);

  // middlewares
  cpuOverloadInterceptor({ app, markup });
  languageDefinition({ app, markup, FALLBACK_SITE_SETTINGS });
  pageValidation({ app, markup, FALLBACK_SITE_SETTINGS });
  affiliateLinkDetect({ app, markup, FALLBACK_SITE_SETTINGS });

  // Hydrate and send markup
  handleRequest({
    app,
    markup,
    ssrMarkup,
    FALLBACK_SITE_SETTINGS,
    ...props
  });

  const serv = app.listen(PORT, () => {
    logger.info(`Server started on PORT: ${PORT}`);
    updateCpuUsage(METRICS_PORT);
  });

  gracefulShutdownListener(serv);
};
