import { useCallback } from 'react';
import { isEmpty } from 'lodash-es';
import {
  getConfigBatch,
  getPageFromBatch,
  preparePageConfig
} from '../../api/getPageConfig';
import { useLRUCache } from '../useLRUCache';

// TODO: Discussed with @i.postol to use only LRU cache in RAM for pages until CMS does not work
// TODO: after CMS begins to work correctly use usePageCache hook which uses RAM (LRU) + IndexedDB
export const useRAMPageCache = ({ FALLBACK_PAGES, platform, language }) => {
  const [, addPage, getItem] = useLRUCache(
    window.pagesBatch && !isEmpty(window.pagesBatch)
      ? {
          [window.pagesBatch.rootPath]: {
            value: {
              ...window.pagesBatch.configs
            },
            isSSR: true
          }
        }
      : null
  );

  const loadBatch = async ({ rootPath }) => {
    const promise = getConfigBatch({
      rootPath,
      FALLBACK_PAGES,
      options: {
        platform,
        language
      }
    });
    addPage(rootPath, promise);
    return promise
      .then((data) => {
        addPage(rootPath, data);
        return data;
      })
      .catch(() => {
        addPage(rootPath, {});
      });
  };

  const getPage = useCallback(
    async ({
      rootPath,
      pathname,
      formFactor,
      isPathnameChanged,
      isLanguageChanged,
      isPlatformChanged
    }) => {
      let batchConfigs = getItem({
        key: rootPath,
        isPathnameChanged,
        isLanguageChanged,
        isPlatformChanged
      });

      if (!batchConfigs) {
        batchConfigs = await loadBatch({
          rootPath
        });
      }
      return Promise.resolve(batchConfigs).then((data) => {
        const pageConfigData = getPageFromBatch(pathname, data);
        return !isEmpty(pageConfigData)
          ? preparePageConfig(pageConfigData, formFactor)
          : null;
      });
    },
    [platform, language]
  );

  return [getPage, loadBatch];
};
