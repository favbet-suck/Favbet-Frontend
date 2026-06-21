import { getSeoConfigFromCMS } from '../../api/getSeoConfigFromCMS';
import { getMatchedPathFromBatch } from '../../utils/getMatchedPathFromBatch';
import { useLRUCache } from '../useLRUCache';

export const getActualBatchConfig = ({ batchConfigs, path }) => {
  const matchedPath = getMatchedPathFromBatch(batchConfigs, path);
  const config =
    (matchedPath && batchConfigs[matchedPath]) || batchConfigs[path];
  return config?.seoConfig || {};
};

export const useSeoBatchPageCache = () => {
  const [, addPage, getItem] = useLRUCache(null);

  const getSeoBatchPageConfig = async ({ pathname, rootPath }) => {
    const path = pathname.replace(/\/$/, '');
    let batchConfigs = getItem({
      key: rootPath
    });

    if (!batchConfigs) {
      if (
        !import.meta.env.REACT_APP_IS_CMS_DISABLED ||
        import.meta.env.REACT_APP_PRIORITY_CMS?.includes(rootPath)
      ) {
        const promise = getSeoConfigFromCMS(rootPath);
        addPage(rootPath, promise);

        try {
          const data = await promise;
          addPage(rootPath, data);
          batchConfigs = data;
        } catch {
          addPage(rootPath, {});
          batchConfigs = {};
        }
      } else {
        addPage(rootPath, {});
        batchConfigs = {};
      }
    }

    if (batchConfigs instanceof Promise) {
      try {
        batchConfigs = await batchConfigs;
      } catch {
        batchConfigs = {};
      }
    }

    return getActualBatchConfig({ batchConfigs, path });
  };

  return [getSeoBatchPageConfig];
};
