import { hasIn, mapValues } from 'lodash-es';
import { mergeDeepRight } from 'ramda';
import { RESPONSE_TYPES } from '@namespace/ssr/src/constants';
import { getIsPageCorrect } from '../../utils/getIsPageCorrect';
import { getMatchedPathFromBatch } from '../../utils/getMatchedPathFromBatch';
import { mergePageConfigOnPlex } from '../../utils/mergePageConfigOnPlex';
import { resetPageSeo } from '../../utils/resetPageSeo';
import { getBatchConfigFromCMS } from '../getBatchConfigFromCMS';
import { getBatchPageConfigPlex } from '../getBatchPageConfigPlex';

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'pages'
);

export const preparePageConfig = (config = {}, formFactor) => {
  const { general = {} } = config || {};
  const pageConfig = isUsePlex
    ? config
    : mergeDeepRight(general, config[formFactor]);
  const isSnippetPage = Object.values(pageConfig?.components || {}).every(
    ({ type }) => type === 'segmented-html-snippet' || type === 'html-snippet'
  );
  const configSource = isUsePlex ? config : pageConfig?.pageConfig;

  return {
    ...pageConfig,
    pageConfig: {
      ...configSource,
      isSnippetPage,
      isHeaderVisible: hasIn(configSource, 'headerVisible')
        ? pageConfig.headerVisible
        : configSource.isHeaderVisible,
      isFooterVisible: hasIn(configSource, 'footerVisible')
        ? pageConfig.footerVisible
        : configSource.isFooterVisible,
      pageName: hasIn(configSource, 'name')
        ? pageConfig.name
        : configSource.pageName,
      isNavMenuVisible: hasIn(configSource, 'navMenuVisible')
        ? pageConfig.navMenuVisible
        : configSource.isNavMenuVisible,
      pageTitleTranslation: hasIn(configSource, 'titleTranslation')
        ? pageConfig.titleTranslation
        : configSource.pageTitleTranslation,
      pageTitle: hasIn(configSource, 'title')
        ? pageConfig.title
        : configSource.pageTitle
    },
    pagePath: config.path
  };
};

export const getPathParts = (pathname) => {
  const parts = pathname.split('/').filter((part) => part.length);
  return parts.reduce(
    (acc, currentPart, idx, array) =>
      array.length > 1 && idx > 0
        ? [...acc, `${acc.at(-1)}/${currentPart}`]
        : [`/${currentPart}`],
    []
  );
};

/**
 * @param path
 * @param batch
 * @returns Object || null
 */
export const getPageFromBatch = (path = '', batch = {}, isSSR = false) => {
  const matchedPath = getMatchedPathFromBatch(batch, path.replace(/\/$/, ''));
  const oldMatchedPath = getPathParts(path).reduce(
    (memo, curr) => batch[curr] || batch[`${curr}/`] || memo,
    null
  );

  const isExact = Boolean(matchedPath && batch[matchedPath]);

  const configData =
    (matchedPath && batch[matchedPath]) || resetPageSeo(oldMatchedPath);

  const isPageCorrect = isExact || getIsPageCorrect(path, configData);

  if (!isPageCorrect && !isSSR) {
    return {};
  }

  return configData || null;
};

const processPriorityConfigs = (cmsConfigs, fallbacks) => {
  const priorityPaths = import.meta.env.REACT_APP_CMS_PRIORITY_FALLBACKS.split(
    ','
  );
  return Object.keys(cmsConfigs).reduce((configs, path) => {
    if (priorityPaths.includes(path)) {
      return {
        ...configs,
        [path]: fallbacks[path]
      };
    }
    return {
      ...configs,
      [path]: cmsConfigs[path]
    };
  }, {});
};

export const mergeConfigs = ({ rootPath, fallbacks, configs }) => {
  if (
    !import.meta.env.REACT_APP_IS_CMS_DISABLED ||
    import.meta.env.REACT_APP_PRIORITY_CMS?.includes(rootPath)
  ) {
    const processedConfigs = import.meta.env.REACT_APP_CMS_PRIORITY_FALLBACKS
      ? processPriorityConfigs(configs, fallbacks)
      : configs;

    const processedBatch = Object.entries({
      ...fallbacks,
      ...processedConfigs
    })?.reduce((acc, [path, config]) => {
      const routesPath = 'general.pageConfig.routes';
      const fallbackOptionalsParam = fallbacks?.general
        ? fallbacks
        : fallbacks[path];
      const isUseFallbackRoutes =
        hasIn(fallbackOptionalsParam, routesPath) && !hasIn(config, routesPath);

      acc[path] = {
        path,
        ...config,
        general: {
          ...config?.general,
          pageConfig: {
            ...config?.general?.pageConfig,
            ...(isUseFallbackRoutes && {
              routes: fallbackOptionalsParam.general.pageConfig.routes
            })
          }
        }
      };
      return acc;
    }, {});

    return processedBatch;
  }

  return fallbacks;
};

export const normalizeFallbacksConfigs = (fallbacksConfigs, platform) => {
  return Object.entries(fallbacksConfigs)?.reduce((acc, [path, config]) => {
    if (isUsePlex && config.general && (config.desktop || config.mobile)) {
      acc[path] = mergePageConfigOnPlex({ path, ...config }, platform);
    } else {
      acc[path] = {
        path,
        ...config
      };
    }

    return acc;
  }, {});
};

export const getConfigBatch = async ({
  rootPath,
  FALLBACK_PAGES,
  options = {}
}) => {
  const { batch } = await getConfigBatchOriginal({
    rootPath,
    FALLBACK_PAGES,
    options
  });

  if (options.isSSR && batch === null) {
    throw RESPONSE_TYPES.GET_RESOURCE_FROM_CMS_ERROR;
  }

  if (options?.isSSR) {
    return { batch };
  }

  return batch;
};

export const getFallbackConfig = async ({ rootPath, FALLBACK_PAGES }) => {
  try {
    const loadFallbackConfig = FALLBACK_PAGES[rootPath];

    if (typeof loadFallbackConfig === 'function') {
      const { default: fallbackConfig } = await loadFallbackConfig();

      return fallbackConfig[rootPath]
        ? mapValues(fallbackConfig, (fallback, path) => ({
            path,
            ...fallback
          }))
        : { [rootPath]: { path: rootPath, ...fallbackConfig } };
    }

    return {};
  } catch {
    return {};
  }
};

async function getConfigBatchOriginal({ rootPath, FALLBACK_PAGES, options }) {
  const fallbackPromise = getFallbackConfig({
    rootPath,
    FALLBACK_PAGES
  });
  try {
    if (
      !import.meta.env.REACT_APP_IS_CMS_DISABLED ||
      import.meta.env.REACT_APP_PRIORITY_CMS?.includes(rootPath)
    ) {
      try {
        const [cmsConfigBatch, fallbackConfig] = await Promise.all([
          isUsePlex
            ? getBatchPageConfigPlex({
                platform: options?.platform,
                lang: options?.language,
                pageUrl: rootPath.slice(1)
              })
            : getBatchConfigFromCMS({ route: rootPath, options }),
          fallbackPromise
        ]);
        const normalizedData = isUsePlex
          ? cmsConfigBatch?.reduce((acc, item) => {
              acc[item.pageUrl] = item;
              return acc;
            }, {})
          : cmsConfigBatch;

        return {
          batch: mergeConfigs({
            rootPath,
            fallbacks: normalizeFallbacksConfigs(
              fallbackConfig,
              options?.platform
            ),
            configs: normalizedData
          })
        };
      } catch (error) {
        const fallbackConfig = await fallbackPromise;
        if (options.isSSR) {
          if (error.message.includes('404')) {
            return {
              batch: normalizeFallbacksConfigs(
                fallbackConfig,
                options?.platform
              )
            };
          }
          throw RESPONSE_TYPES.GET_RESOURCE_FROM_CMS_ERROR;
        }
        return {
          batch: normalizeFallbacksConfigs(fallbackConfig, options?.platform)
        };
      }
    } else {
      const fallbackConfig = await fallbackPromise;
      return {
        batch: normalizeFallbacksConfigs(fallbackConfig, options?.platform)
      };
    }
  } catch (e) {
    console.error(e);
    return { batch: {} }; // Edge case when we cannot load fallbacks, just 404 page and user must try change page to load new configs
  }
}
