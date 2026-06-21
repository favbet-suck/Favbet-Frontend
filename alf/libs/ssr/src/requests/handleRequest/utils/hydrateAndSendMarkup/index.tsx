import type { ReactElement } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { ChunkExtractor } from '@loadable/server';
import httpContext from 'express-http-context';
import { isEmpty, map } from 'lodash-es';
import { DateTime } from 'luxon';
import myPath from 'path';
import { getActualPageConfig, getConfigBatch } from '@namespace/cms';
import type { SiteSettings } from '@namespace/cms/src/storeSettings';
import { COOKIES_KEYS } from '@namespace/helpers';
import addSlashToPathEnd from '@namespace/helpers/src/utils/addSlashToPathEnd';
import { HTTP_CONTEXT_KEYS, STORE_NAMES } from '@namespace/helpers-store';
import {
  convertTranslationsToLowerCase,
  DATE_FORMATS_TYPES
} from '@namespace/i18n';
import { getCmsTranslations as loadTranslations } from '@namespace/i18n/src/api';
import defaultTranslationsRaw from '@namespace/i18n/src/en.json';
import { SiteSettingsProvider } from '@namespace/layout';
import { getPromotions } from '@namespace/promotions/src/api';
import { SnippetsResponse } from '@namespace/snippets/src/store/types';
import { parseBTagParam } from '@namespace/user';
import { COLOR_SCHEME_PLUGS, RESPONSE_TYPES } from '../../../../constants';
import { PromotionsData } from '../../../../types/promotions';
import {
  BatchConfig,
  HydrateAndSendMarkupProps,
  InitialStores,
  Markup,
  StatusCode,
  Translations
} from '../../../../types/types';
import {
  getCachedItemFromCacheAsync,
  setToCache
} from '../../../../utils/cache';
import { getPromoPageTypePromoIdTournamentId } from '../../../../utils/getPromoPageTypePromoIdTournamentId';
import {
  getHiddenLanguageInUrl,
  getLanguage,
  getLogger,
  getPathsAliases,
  getPathWithoutLang,
  getRequestId
} from '../../../../utils/httpContext';
import { loadSiteSettings } from '../../../loadSiteSettings';
import { getActualBatch } from './utils/getActualBatch';
import { getActualSnippetsIds } from './utils/getActualSnippetsIds';
import { loadSnippets } from './utils/loadSnippets';
import { splitReqUrl } from './utils/splitReqUrl';

const defaultTranslations = convertTranslationsToLowerCase(
  defaultTranslationsRaw
) as Translations;

const FIVE_MINUTES_IN_MILLISECONDS = 5 * 60 * 1000;

export const hydrateAndSendMarkup = async ({
  FALLBACK_PAGES,
  FALLBACK_SITE_SETTINGS,
  FALLBACK_SNIPPETS,
  App,
  DATE_FORMATS,
  CURRENCY_FORMATS,
  initialDeviceOptions,
  countryId,
  cachedUrl,
  userBtag,
  ssrMarkup
}: HydrateAndSendMarkupProps): Promise<{
  responseData: string;
  statusCode: StatusCode;
}> => {
  const pathWithoutLang = getPathWithoutLang();
  const language = getLanguage();
  const pathsAliases = getPathsAliases();
  const hiddenLanguageInUrl = getHiddenLanguageInUrl();
  const url = `/${language}${
    pathsAliases?.[pathWithoutLang] || pathWithoutLang
  }`;
  const { rootPath } = splitReqUrl(url);
  const path = pathsAliases?.[pathWithoutLang] || pathWithoutLang || '';
  const requestId = getRequestId();
  const logger = getLogger();

  const { pageType } = initialDeviceOptions || {};
  const promises = [
    getCachedItemFromCacheAsync({
      key: `/siteSettings/${pageType}`,
      load: async () =>
        loadSiteSettings({
          FALLBACK_SITE_SETTINGS,
          pageType
        })
    }),
    getCachedItemFromCacheAsync({
      key: language,
      load: async () =>
        loadTranslations(language, {
          isSSR: true,
          headers: { 'X-Request-Id': requestId },
          logger
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } as any)
    })
  ];
  let batch: {
    rootPath?: string;
    configs?: BatchConfig;
  } = {};

  if (rootPath) {
    promises.push(
      getCachedItemFromCacheAsync({
        key: `batch${rootPath}`,
        load: async () =>
          getConfigBatch({
            rootPath,
            FALLBACK_PAGES,
            options: {
              isSSR: true,
              headers: { 'X-Request-Id': requestId },
              logger
            }
          })
      })
    );
  }

  const cmsPromises = await Promise.all(promises);
  const [siteSettingsData, translationsData, batchData] = cmsPromises;

  const { data: siteSettings } = siteSettingsData || {};
  const { data: translations } = translationsData || {};
  const {
    data: { batch: pageBatch }
  } = (batchData as unknown as { data: { batch: BatchConfig } }) || {
    data: {}
  };

  if (isEmpty(pageBatch) || isEmpty(siteSettings) || isEmpty(translations)) {
    const responseType =
      (isEmpty(pageBatch) && RESPONSE_TYPES.ERROR_ON_LOAD_PAGE_BATCH) ||
      (isEmpty(siteSettings) && RESPONSE_TYPES.ERROR_ON_LOAD_SITE_SETTINGS) ||
      (isEmpty(translations) && RESPONSE_TYPES.ERROR_ON_LOAD_TRANSLATIONS) ||
      RESPONSE_TYPES.ERROR_ON_LOAD_SOME_DATA_FROM_CMS;

    const error = new Error(responseType) as Error & { responseType: string };
    error.responseType = responseType;
    throw error;
  }

  global.ACTUAL_SITE_SETTINGS[pageType] = siteSettings as SiteSettings;

  const { promoPageType, promoId } = getPromoPageTypePromoIdTournamentId({
    generalRoutes: (siteSettings as SiteSettings).generalRoutes,
    path
  });

  let promotions: PromotionsData = null;
  if (promoPageType && promoId) {
    const response = await getCachedItemFromCacheAsync<PromotionsData>({
      key: 'promotions',
      load: async () =>
        getPromotions({
          isSSR: true,
          headers: { 'X-Request-Id': requestId },
          logger
        }) as unknown as Promise<PromotionsData> // improve when @namespace/promotions moved to TS
    });
    const { data: promotionsResponse } = response || { data: null };

    global.ACTUAL_PROMOTIONS_IDS = map(promotionsResponse, 'promoId');
    promotions = promotionsResponse;
  }

  const mergedTranslations = {
    ...defaultTranslations,
    ...(translations || {})
  };

  batch = pageBatch
    ? {
        rootPath,
        configs: getActualBatch(pageBatch, url) || {}
      }
    : batch;

  const actualPageConfig = getActualPageConfig({
    initialPageConfig: batch.configs,
    pageType,
    pathname: path,
    isSSR: true
  }) || {
    pageConfig: {},
    layout: {},
    components: {},
    wrapperTypes: []
  };

  let snippets: SnippetsResponse = {};
  const snippetsIds = getActualSnippetsIds({
    pageSettings: actualPageConfig,
    promotions,
    promoId
  });

  if (snippetsIds.length) {
    snippets = await loadSnippets(
      snippetsIds,
      language,
      pageType,
      FALLBACK_SNIPPETS
    );
  }

  let modifiedSiteSettings: Partial<SiteSettings> = {
    ...siteSettings,
    isSiteSettingsLoaded: true
  };
  if (countryId) {
    modifiedSiteSettings = {
      ...(siteSettings as SiteSettings),
      ssr: { cookies: { [COOKIES_KEYS.COUNTRY_ID]: countryId } }
    };
  }

  const i18nStoreData = {
    dateFormats: isEmpty(DATE_FORMATS) ? DATE_FORMATS_TYPES : DATE_FORMATS,
    currencyFormats: CURRENCY_FORMATS,
    translations: mergedTranslations,
    isTranslationsInitialized: true,
    language
  };

  const initialServerStoresState: InitialStores = {
    [STORE_NAMES.DEVICE]: initialDeviceOptions,
    [STORE_NAMES.I18N]: i18nStoreData,
    [STORE_NAMES.SETTINGS]: modifiedSiteSettings
  };

  const initialHydrationStoresState: InitialStores = {
    [STORE_NAMES.DEVICE]: initialDeviceOptions,
    [STORE_NAMES.I18N]: i18nStoreData,
    [STORE_NAMES.SETTINGS]: modifiedSiteSettings
  };

  if (promotions) {
    const promosStoreData = {
      promotions,
      isPromosLoaded: true
    };
    initialServerStoresState[STORE_NAMES.PROMOTIONS] = promosStoreData;
    initialHydrationStoresState[STORE_NAMES.PROMOTIONS] = promosStoreData;
  }

  if (userBtag) {
    const userStoreData = {
      settings: { bTag: parseBTagParam(userBtag) }
    };
    initialServerStoresState[STORE_NAMES.USER] = userStoreData;
    initialHydrationStoresState[STORE_NAMES.USER] = userStoreData;
  }

  httpContext.set(HTTP_CONTEXT_KEYS.INITIAL_STATE, initialHydrationStoresState);

  const statsFile = myPath.resolve('./build/loadable-stats.json');
  const extractor = new ChunkExtractor({ statsFile });

  const jsx = extractor.collectChunks(
    <StaticRouter
      location={addSlashToPathEnd(
        `${
          language === hiddenLanguageInUrl ? '' : `/${language}`
        }${pathWithoutLang}`
      )}
    >
      <SiteSettingsProvider>
        <App
          initialPageConfig={actualPageConfig}
          colorScheme={{
            activeTheme: COLOR_SCHEME_PLUGS.ACTIVE_THEME,
            activeColorScheme: COLOR_SCHEME_PLUGS.ACTIVE_COLOR_SCHEME,
            selectedColorMode: COLOR_SCHEME_PLUGS.SELECTED_COLOR_MODE
          }}
        />
      </SiteSettingsProvider>
    </StaticRouter>
  );

  const appContent = renderToString(jsx as ReactElement);
  const hydrationMarkup = (preparedMarkup: Markup): Markup =>
    preparedMarkup
      .replace(
        '<head>',
        `<head>${extractor.getLinkTags()}${extractor.getStyleTags()}`
      )
      .replace('<div id="root"></div>', `<div id="root">${appContent}</div>`)
      .replace('class="loaderWrap"', `class="loaderWrap loaderHidden"`)
      .replace('</body>', `${extractor.getScriptTags()}</body>`);

  const preparedTranslations = !isEmpty(mergedTranslations)
    ? `window.translations = ${JSON.stringify({
        [STORE_NAMES.I18N]: {
          translations: mergedTranslations,
          isTranslationsInitialized: true,
          language
        }
      })}`
    : '';

  const preparedDataForPage = `
    window.pagesBatch = ${JSON.stringify(batch)};
    window.snippets = ${JSON.stringify(snippets)};
    window.initialStoresState = ${JSON.stringify(initialHydrationStoresState)};
  `;

  const cachedDataKey = `${cachedUrl}${DateTime.now()
    .setZone('utc')
    .toFormat('yyyy_MM-dd_HH_mm_ss_SSS')}`;

  const dataWithInsertedCMSData = hydrationMarkup(
    ssrMarkup.replace(
      '<script id="ssr-data"></script>',
      `<script>
        function onloadSsrData() {
          window.ssrDataLoaded = true;
        }
      </script>
      <script id="ssr-page-data" src="/ssr/data${cachedDataKey}" async onload="onloadSsrData()" onerror="onloadSsrData()"></script>
       <script>
         window.IS_SSR = true;
       </script>
       <script id="ssr-data"></script>
      `
    )
  );

  setToCache<string>(cachedDataKey, preparedDataForPage, {
    maxAge: global.MAX_CACHE_DIFF_MILLISECONDS + FIVE_MINUTES_IN_MILLISECONDS // For the case when the user received the html right before it was deleted
  });

  global.ACTUAL_TRANSLATIONS[language] = preparedTranslations;

  setToCache<string>(`/translations/${language}`, preparedTranslations, {
    maxAge: global.MAX_CACHE_DIFF_MILLISECONDS + FIVE_MINUTES_IN_MILLISECONDS // For the case when the user received the html right before it was deleted
  });

  return {
    responseData: dataWithInsertedCMSData,
    statusCode: 200
  };
};
