import { Application, NextFunction, Request, Response } from 'express';
import httpContext from 'express-http-context';
import type { SiteSettingsRaw } from '@namespace/cms/src/storeSettings';
import { COOKIES_KEYS } from '@namespace/helpers';
import { RESPONSE_TYPES } from '../../constants';
import { Markup } from '../../types/types';
import { getActualSiteSettings } from '../../utils/getActualSiteSettings';
import {
  getContextInitialDeviceOptions,
  getLogger,
  getUrl
} from '../../utils/httpContext';
import { returnStub } from '../../utils/returnStub';

interface AffiliateLinkDetectParams {
  app: Application;
  markup: Markup;
  FALLBACK_SITE_SETTINGS: SiteSettingsRaw;
}

export const affiliateLinkDetect = ({
  app,
  markup,
  FALLBACK_SITE_SETTINGS
}: AffiliateLinkDetectParams): void | Response => {
  app.use(async (_req: Request, res: Response, next: NextFunction) => {
    const logger = getLogger();
    const url = getUrl();
    try {
      const initialDeviceOptions = getContextInitialDeviceOptions();
      const pageType = initialDeviceOptions?.pageType;
      const siteSettings = await getActualSiteSettings({
        pageType,
        FALLBACK_SITE_SETTINGS
      });

      if (siteSettings) {
        const { siteConfig } = siteSettings;
        const queryParams = _req.query;

        const { affiliateLink: parametersList } = siteConfig;

        let userBtag = _req.cookies[COOKIES_KEYS.B_TAG] || '';

        if (
          parametersList &&
          parametersList.length &&
          queryParams[COOKIES_KEYS.B_TAG]
        ) {
          userBtag = String(queryParams[COOKIES_KEYS.B_TAG]);
        }

        if (userBtag) {
          httpContext.set('userBtag', userBtag);
        }

        return next();
      }
      logger.info(
        `A stub was returned on the path: ${url}, siteSettings not found in cache. Response type: ${RESPONSE_TYPES.SITE_SETTINGS_NOT_FOUND_IN_CACHE}`
      );

      return returnStub(res, markup);
    } catch (e) {
      logger.error(
        `Affiliate link detect error, stub was returned on the path: ${url}. ${
          e instanceof Error && e.message && ` ERROR MESSAGE: ${e.message}`
        }. Response type: ${RESPONSE_TYPES.PAGE_VALIDATION_ERROR}`
      );
      return returnStub(res, markup);
    }
  });
};
