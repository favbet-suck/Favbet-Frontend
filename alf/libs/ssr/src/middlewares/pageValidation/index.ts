import { Application, NextFunction, Request, Response } from 'express';
import httpContext from 'express-http-context';
import { getPathParts } from '@namespace/cms/src/api/getPageConfig';
import type { SiteSettingsRaw } from '@namespace/cms/src/storeSettings';
import { RESPONSE_TYPES } from '../../constants';
import { Markup } from '../../types/types';
import { getActualSiteSettings } from '../../utils/getActualSiteSettings';
import { getPromoPageTypePromoIdTournamentId } from '../../utils/getPromoPageTypePromoIdTournamentId';
import {
  getContextInitialDeviceOptions,
  getLogger,
  getPathWithoutLang,
  getUrl
} from '../../utils/httpContext';
import { returnStub } from '../../utils/returnStub';
import { findSuitablePath } from './utils/findSuitablePath';
import { getActualPromotions } from './utils/getActualPromotions';

interface PageValidationParams {
  app: Application;
  markup: Markup;
  FALLBACK_SITE_SETTINGS: SiteSettingsRaw;
}

export const pageValidation = ({
  app,
  markup,
  FALLBACK_SITE_SETTINGS
}: PageValidationParams): void | Response => {
  app.use(async (_req: Request, res: Response, next: NextFunction) => {
    const logger = getLogger();
    const url = getUrl();

    try {
      const pathWithoutLang = getPathWithoutLang();
      const initialDeviceOptions = getContextInitialDeviceOptions();
      const pageType = initialDeviceOptions?.pageType;

      const siteSettings = await getActualSiteSettings({
        pageType,
        FALLBACK_SITE_SETTINGS
      });

      if (siteSettings) {
        const { pathsAliases, validPagesForHydration = [] } =
          siteSettings.otherSettings || {};

        const path = pathsAliases?.[pathWithoutLang] || pathWithoutLang || '';
        const { promoPageType, promoId, promoPath } =
          getPromoPageTypePromoIdTournamentId({
            generalRoutes: siteSettings.generalRoutes,
            path
          });

        const pathParts = getPathParts(path);
        const suitablePath = findSuitablePath({
          validPagesForHydration,
          pathParts
        });

        if (suitablePath) {
          if (!promoPageType) {
            httpContext.set('pathWithoutLang', suitablePath);
            return next();
          }
          const promotionsIds = await getActualPromotions();
          if (promoId && promotionsIds) {
            const validPromoId = promotionsIds.includes(promoId) && promoId;

            if (
              (validPromoId &&
                promoPageType &&
                path === `${promoPath}${validPromoId}`) ||
              path === `${promoPath}${validPromoId}/`
            ) {
              httpContext.set('pathWithoutLang', `${promoPath}${promoId}`);
              return next();
            }
            logger.info(
              `A stub was returned on the path: ${url}, this page is invalid. Response type: ${RESPONSE_TYPES.PAGE_IS_INVALID}`
            );

            return returnStub(res, markup);
          }
          return next();
        }
        logger.info(
          `A stub was returned on the path: ${url}, this page is invalid. Response type: ${RESPONSE_TYPES.PAGE_IS_INVALID}`
        );
        return returnStub(res, markup);
      }

      logger.info(
        `A stub was returned on the path: ${url}, siteSettings not found in cache. Response type: ${RESPONSE_TYPES.SITE_SETTINGS_NOT_FOUND_IN_CACHE}`
      );

      return returnStub(res, markup);
    } catch (e) {
      logger.error(
        `Page validation error, stub was returned on the path: ${url}. ${
          e instanceof Error && e.message && ` ERROR MESSAGE: ${e.message}`
        }. Response type: ${RESPONSE_TYPES.PAGE_VALIDATION_ERROR}`
      );
      return returnStub(res, markup);
    }
  });
};
