import { Request, Response } from 'express';
import { COOKIES_KEYS } from '@namespace/helpers';
import { RESPONSE_TYPES } from '../../constants';
import { HandleRequestProps, StatusCode } from '../../types/types';
import {
  getCachedItemFromCache,
  getCachedUrlsItemsCount
} from '../../utils/cache';
import { getActiveHandlesAndRequests } from '../../utils/getActiveHandlesAndRequests';
import {
  getContextInitialDeviceOptions,
  getLanguage,
  getLogger,
  getPathWithoutLang,
  getUrl,
  getUserBtag
} from '../../utils/httpContext';
import { returnStub } from '../../utils/returnStub';
import { addColorScheme } from './utils/addColorScheme';
import { hydrateAndSendMarkup } from './utils/hydrateAndSendMarkup';

export const handleRequest = ({
  app,
  markup,
  ssrMarkup,
  CSS_THEME,
  AVAILABLE_COLOR_SCHEMES,
  DEFAULT_COLOR_SCHEME,
  ...props
}: HandleRequestProps): void => {
  app.get(
    '*',
    async (req: Request, res: Response): Promise<Response | void> => {
      const logger = getLogger();
      const language = getLanguage();
      const initialDeviceOptions = getContextInitialDeviceOptions();
      const url = getUrl();
      const pathWithoutLang = getPathWithoutLang();
      const userBtag = getUserBtag();

      try {
        logger.info(
          `Load information started under the following path: ${url}. Cached urls items count: ${getCachedUrlsItemsCount()}, ${getActiveHandlesAndRequests()}. Response type: ${
            RESPONSE_TYPES.STARTED_LOAD_INFORMATION
          }`
        );

        const validUrl = `/${language}${pathWithoutLang}`
          .split('/')
          .filter((part) => part.length)
          .join('/');

        const countryId =
          req.headers['cf-ipcountry']?.toString() ||
          req.cookies[COOKIES_KEYS.TEST_COUNTRY_ID] ||
          req.cookies[COOKIES_KEYS.COUNTRY_ID];

        const cachedUrl = `/${validUrl.split('/').join('_') || 'default'}_${
          initialDeviceOptions.deviceFormFactor
        }${countryId ? `_${countryId}` : ''}${initialDeviceOptions.isIOS ? '_isIOS' : ''}${userBtag ? `_${userBtag}` : ''}`;

        const { data: response } = await getCachedItemFromCache<{
          responseData: string | null;
          statusCode: StatusCode;
          responseType?: string;
        } | null>({
          key: cachedUrl,
          load: async () =>
            hydrateAndSendMarkup({
              initialDeviceOptions,
              countryId,
              cachedUrl,
              ssrMarkup,
              userBtag,
              ...props
            }),
          requestUrl: validUrl
        });

        if (response?.responseData) {
          const { responseData, statusCode } = response;

          logger.info(
            `Load information from the cache is finished under the following path: ${url}. Device: ${
              initialDeviceOptions.deviceFormFactor
            }, countryId: ${countryId}, cookieCountryId: ${
              req.cookies[COOKIES_KEYS.COUNTRY_ID]
            }, testCookieCountryId: ${
              req.cookies[COOKIES_KEYS.TEST_COUNTRY_ID]
            }, isIOS: ${
              initialDeviceOptions.isIOS
            }, language: ${language}, cachedUrl=${cachedUrl}, cached urls items count: ${getCachedUrlsItemsCount()}. Response type: ${
              RESPONSE_TYPES.FINISHED_LOAD_INFORMATION_FROM_CACHE
            }`
          );

          res.header('Cache-Control', 'no-cache, no-store, must-revalidate');
          return res.status(statusCode).send(
            addColorScheme({
              responseData,
              CSS_THEME,
              DEFAULT_COLOR_SCHEME,
              AVAILABLE_COLOR_SCHEMES,
              cookies: req.cookies
            })
          );
        }

        logger.info(
          `A stub was returned on the path: ${url}, ${
            response?.responseData === null
              ? 'no hydrated data, an error occurred during hydration'
              : 'the answer is not in the cache'
          }. Device: ${
            initialDeviceOptions.deviceFormFactor
          }, countryId: ${countryId}, cookieCountryId: ${
            req.cookies[COOKIES_KEYS.COUNTRY_ID]
          }, testCookieCountryId: ${
            req.cookies[COOKIES_KEYS.TEST_COUNTRY_ID]
          }, isIOS: ${
            initialDeviceOptions.isIOS
          }, language: ${language}, cached urls items count: ${getCachedUrlsItemsCount()}. Response type: ${
            response?.responseType || RESPONSE_TYPES.PAGE_NOT_IN_CACHE
          }`
        );
        return returnStub(res, markup);
      } catch (e) {
        logger.error(
          `UNHANDLED ERROR!!! Serving static without cache data.${
            e instanceof Error && e.message
              ? ` ERROR MESSAGE: ${e.message}`
              : ''
          }, path: ${url}. Response type: ${
            RESPONSE_TYPES.HANDLE_REQUEST_ERROR
          }`
        );

        return returnStub(res, markup);
      }
    }
  );
};
