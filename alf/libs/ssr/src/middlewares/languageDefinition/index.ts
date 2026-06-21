import { Application } from 'express';
import httpContext from 'express-http-context';
import { stringify } from 'qs';
import { v4 as uuidv4 } from 'uuid';
import type { SiteSettingsRaw } from '@namespace/cms/src/storeSettings';
import { removeLangFromPathname } from '@namespace/helpers';
import {
  getAvailableLanguageFromPath,
  getLanguageFromPath
} from '@namespace/i18n';
import { RESPONSE_TYPES } from '../../constants';
import { Markup } from '../../types/types';
import { addLang } from '../../utils/addLang';
import { getActualSiteSettings } from '../../utils/getActualSiteSettings';
import { logger } from '../../utils/logger';
import { returnStub } from '../../utils/returnStub';
import { getInitialDeviceOptions } from './utils/getInitialDeviceOptions';

interface LanguageDefinitionOptions {
  app: Application;
  markup: Markup;
  FALLBACK_SITE_SETTINGS: SiteSettingsRaw;
}

export const languageDefinition = ({
  app,
  markup,
  FALLBACK_SITE_SETTINGS
}: LanguageDefinitionOptions): void => {
  app.use(async (req, res, next) => {
    const url = httpContext.get('url');
    try {
      const initialDeviceOptions = getInitialDeviceOptions(
        req.get('User-Agent')
      );
      const { pageType } = initialDeviceOptions;
      const requestId = req.headers['x-request-id'] || uuidv4();
      const IS_PRERENDER = req.headers['x-prerender'] === '1';
      const childLogger = logger.child({ requestId });
      if (!global.REDIS) {
        childLogger.info(
          `A stub was returned on the path: ${url}, no connection to Redis. Response type: ${RESPONSE_TYPES.NO_CONNECTION_TO_REDIS}`
        );
        return returnStub(res, markup);
      }
      const currentPath = removeLangFromPathname(url);

      httpContext.set('initialDeviceOptions', initialDeviceOptions);
      httpContext.set('requestId', requestId);
      httpContext.set('logger', childLogger);
      httpContext.set('pathWithoutLang', currentPath.split('?')[0]);

      const siteSettings = await getActualSiteSettings({
        pageType,
        FALLBACK_SITE_SETTINGS
      });

      if (siteSettings) {
        const {
          defaultLanguage,
          languages = [],
          useBrowserLanguage = true,
          prerenderLang = 'uk'
        } = siteSettings.siteConfig || {};
        const {
          isReplaceRuBrowserLanguage = false,
          hiddenLanguageInUrl,
          pathsAliases
        } = siteSettings.otherSettings || {};
        httpContext.set('pathsAliases', pathsAliases);
        httpContext.set('hiddenLanguageInUrl', hiddenLanguageInUrl);
        const availableBrowserLanguage = req.acceptsLanguages(languages);
        const finalBrowserLanguage =
          isReplaceRuBrowserLanguage && availableBrowserLanguage === 'ru'
            ? 'uk'
            : availableBrowserLanguage;
        const languageFromPath = getAvailableLanguageFromPath(url, languages);
        const detectedLanguage = useBrowserLanguage
          ? finalBrowserLanguage || defaultLanguage
          : defaultLanguage;
        const language = (IS_PRERENDER && prerenderLang) || detectedLanguage;
        const langInCookie = req.cookies?.LANGUAGE;
        const lang = languageFromPath || langInCookie || language;
        httpContext.set('language', lang || hiddenLanguageInUrl);
        const isSameAsPrerenderLang =
          url === '/' && prerenderLang && prerenderLang === lang;
        if (
          siteSettings.generalRoutes.lobby &&
          currentPath === '/' &&
          currentPath !== siteSettings.generalRoutes.lobby
        ) {
          const urlParameters = new URLSearchParams(url.query);
          const newUrl = addLang(siteSettings.generalRoutes.lobby)(lang);
          const queryString = urlParameters.toString();
          childLogger.info(
            `Redirect, when lobby page !== '/', page URL: ${url}. Response type: ${RESPONSE_TYPES.REDIRECT_WHEN_CUSTOM_LOBBY_PAGE}`
          );
          return res.redirect(`${newUrl}${queryString}`);
        }

        const urlParameters = new URLSearchParams(stringify(req.query));
        const queryString = urlParameters.toString();
        if (
          (languageFromPath && languageFromPath === hiddenLanguageInUrl) ||
          (lang === hiddenLanguageInUrl && getLanguageFromPath(url))
        ) {
          res.cookie('LANGUAGE', hiddenLanguageInUrl, {
            maxAge: 60 * 60 * 24 * 365
          });
          childLogger.info(
            `Redirect to path without language ${`${currentPath}${queryString}`}, page URL: ${url}. Response type: ${
              RESPONSE_TYPES.REDIRECT_TO_PATH_WITHOUT_LANGUAGE
            }`
          );
          return res.redirect(currentPath);
        }
        if (
          !isSameAsPrerenderLang &&
          languageFromPath !== lang &&
          ((hiddenLanguageInUrl &&
            lang &&
            lang !== hiddenLanguageInUrl &&
            langInCookie !== hiddenLanguageInUrl) ||
            !hiddenLanguageInUrl)
        ) {
          const newUrl = addLang(url)(lang);
          childLogger.info(
            `Invalid language in path: ${url}, redirect to valid language by path ${newUrl}. Response type: ${RESPONSE_TYPES.REDIRECT_TO_VALID_LANGUAGE}`
          );
          return res.redirect(newUrl);
        }
        return next();
      }

      childLogger.info(
        `A stub was returned on the path: ${url}, siteSettings not found in cache. Response type: ${RESPONSE_TYPES.SITE_SETTINGS_NOT_FOUND_IN_CACHE}`
      );
      return returnStub(res, markup);
    } catch (e) {
      logger.error(
        `Language definition error, stub was returned on the path: ${url}.${
          e instanceof Error && e.message && ` ERROR MESSAGE: ${e.message}`
        }. Response type: ${RESPONSE_TYPES.LANGUAGE_DEFINITION_ERROR}`
      );
      return returnStub(res, markup);
    }
  });
};
