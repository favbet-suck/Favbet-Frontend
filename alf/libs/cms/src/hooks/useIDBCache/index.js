import { useCallback, useEffect, useMemo, useState } from 'react';
import { openDB } from 'idb';

export const useIDBCache = ({
  name,
  version,
  upgrade,
  blocked,
  blocking,
  terminated
}) => {
  const [queue, setQueue] = useState([]);
  const [cache, setCache] = useState(null);

  const addToQueueOrExec = useCallback(
    (handler) => {
      if (cache === null) {
        return setQueue((prevQueue) => [...prevQueue, handler]);
      }
      return handler(cache);
    },
    [cache]
  );

  const { addItem, getItem, removeItem } = useMemo(
    () => ({
      async getItem(key, storage, itemVersion) {
        const handler = async (db) => {
          const item = await db.get(storage, key);

          if (item && item.version === itemVersion) {
            return item.value;
          }

          return null;
        };
        addToQueueOrExec(handler);
      },
      async addItem(key, value, storage, itemVersion) {
        const handler = async (db) =>
          db.put(storage, { value, version: itemVersion }, key);
        addToQueueOrExec(handler);
      },
      async removeItem(key, storage) {
        const handler = async (db) => db.delete(storage, key);
        addToQueueOrExec(handler);
      }
    }),
    [cache]
  );

  useEffect(() => {
    if (cache !== null && queue.length > 0) {
      (async () => {
        await Promise.all(queue.map((f) => f(cache)));
        setQueue([]);
      })();
    }
  }, [cache, queue]);

  useEffect(() => {
    if (version) {
      (async () => {
        const cacheInstance = await openDB(name, version, {
          upgrade,
          blocked,
          blocking,
          terminated
        });

        setCache(cacheInstance);
      })();
    }
  }, [version]);

  return [cache, addItem, getItem, removeItem];
};
