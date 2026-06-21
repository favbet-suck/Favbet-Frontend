import { useCallback, useMemo } from 'react';
import { useIDBCache } from '../useIDBCache';
import { useLRUCache } from '../useLRUCache';

export const useComplexCache = ({
  name,
  version,
  upgrade,
  blocked,
  blocking,
  terminated,
  lruLimit = 100
}) => {
  const [lruCache, addToLRU, getFromLRU, removeFromLRU] = useLRUCache(lruLimit);
  const [idbCache, addToIDB, getFromIDB, removeFromIDB] = useIDBCache({
    name,
    version,
    upgrade,
    blocked,
    blocking,
    terminated
  });

  const addItem = useCallback(
    (key, value, storage, itemVersion) => {
      addToLRU(value, key);
      addToIDB(key, value, storage, itemVersion);
    },
    [addToIDB]
  );

  const { getItem } = useMemo(
    () => ({
      async getItem(itemVersion, key, storage, fetchCallback) {
        const lruItem = getFromLRU(key);

        if (lruItem) {
          return lruItem;
        }

        const idbItem = await getFromIDB(key, storage, itemVersion);

        if (idbItem) {
          addToIDB(idbItem, key);
          return idbItem;
        }

        return fetchCallback();
      }
    }),
    [getFromIDB]
  );

  const removeItem = useCallback(
    (key, storage) => {
      removeFromLRU(key);
      removeFromIDB(key, storage);
    },
    [removeFromIDB]
  );

  return [lruCache, idbCache, addItem, getItem, removeItem];
};
