import { CacheEntry } from '../../types/cache';
import { Url } from '../../types/types';
import { getLogger } from '../httpContext';

type Key = string;
type MaxAge = number;

export const getTime = (extraTime: number = 0): number => {
  const date = new Date();
  return date.getTime() + extraTime;
};

const cachedUrlsMap = new Map();

export const getItemFromCachedUrlsState = (key: Key) => cachedUrlsMap.get(key);
export const setItemToCachedUrlsState = <T>(
  key: Key,
  value: Promise<T>
): void => {
  cachedUrlsMap.set(key, value);
};

export const removeItemFromCachedUrlsState = (key: Key): void => {
  cachedUrlsMap.delete(key);
};
export const getCachedUrlsItemsCount = (): number => cachedUrlsMap.size;

const getKey = (key: Key, withoutPrefix: boolean = false) =>
  `${withoutPrefix ? '' : global.SSR_REDIS_KEY_PREFIX || ''}${key}`;

export const asyncRedisHandler = async <T>(
  connectToRedis: () => Promise<T>,
  connectType: string
): Promise<T> => {
  let timeoutHandle;
  try {
    const redisPromise = connectToRedis();
    const timeoutPromise = new Promise<T>((_, reject) => {
      timeoutHandle = setTimeout(() => {
        reject(new Error('Timeout'));
      }, 200);
    });

    const result = await Promise.race([redisPromise, timeoutPromise]);
    clearTimeout(timeoutHandle);
    return result;
  } catch (error) {
    const logger = getLogger();
    if (error instanceof Error) {
      if (error.message === 'Timeout') {
        logger.error(`Redis timeout in async ${connectType}`);
      } else {
        logger.error(
          `Redis error in async ${connectType} ${error?.message || error}`
        );
      }
    }
    throw error;
  }
};

export const getItemFromCache = async <T>(
  key: Key,
  withoutPrefix: boolean = false
): Promise<T | null> => {
  const cachedData = await asyncRedisHandler(
    async () => await global.REDIS.get(getKey(key, withoutPrefix)),
    'redis.get()'
  );
  if (cachedData) {
    return JSON.parse(cachedData);
  }

  return null;
};

export const setToCache = async <T>(
  key: Key,
  value: T,
  options: { maxAge: MaxAge }
): Promise<void> => {
  const { maxAge } = options;
  await asyncRedisHandler(
    async () =>
      await global.REDIS.set(getKey(key), JSON.stringify(value), 'PX', maxAge),
    'redis.set()'
  );
};

export const clearCache = async (): Promise<void> => {
  await asyncRedisHandler(
    async () => await global.REDIS.flushall(),
    'redis.flushall()'
  );
};

export const getAllCacheKeys = async (): Promise<string[]> =>
  await asyncRedisHandler(
    async () => await global.REDIS.keys('*'),
    'redis.keys()'
  );

export const getCachedItemCount = async (): Promise<number> =>
  await asyncRedisHandler(
    async () => await global.REDIS.dbsize(),
    'redis.dbsize()'
  );

export const removeFromCache = async (key: Key): Promise<void> => {
  await asyncRedisHandler(
    async () => await global.REDIS.del(getKey(key)),
    'redis.del()'
  );
};

interface GetCachedItemFromCacheParams<T = CacheEntry<void>> {
  key: Key;
  load: () => Promise<T>;
  requestUrl: Url;
  maxAge?: MaxAge;
}

export const getCachedItemFromCache = async <T = CacheEntry<void>>({
  key,
  load,
  requestUrl,
  maxAge = global.MAX_CACHE_DIFF_MILLISECONDS
}: GetCachedItemFromCacheParams<T>): Promise<{
  data: T | null;
}> => {
  const logger = getLogger();

  const { data, cacheValidDate } = (await getItemFromCache<CacheEntry<T>>(
    key
  )) || { data: null };
  const isLoad = getItemFromCachedUrlsState(key); // isLoad it's promise

  const invalidCache = cacheValidDate && cacheValidDate < getTime();
  const haveCache = Boolean(cacheValidDate);

  if ((!cacheValidDate || invalidCache) && !isLoad) {
    logger.debug(
      `REQUEST: ${requestUrl}. Not have ${
        haveCache && invalidCache ? 'valid' : ''
      } cache. Load information started.`
    );

    const promise = load()
      .then(async (d) => {
        logger.debug(
          `REQUEST: ${requestUrl}. Not have ${
            haveCache && invalidCache ? 'valid' : ''
          } cache. Information successfully loaded.`
        );

        await setToCache<CacheEntry<T>>(
          key,
          {
            data: d,
            cacheValidDate: getTime(global.VALID_CACHE_DIFF_MILLISECONDS)
          },
          { maxAge }
        );
        removeItemFromCachedUrlsState(key);
      })
      .catch(async (error) => {
        logger.debug(
          `REQUEST: ${requestUrl}. Not have ${
            haveCache && invalidCache ? 'valid' : ''
          } cache. Load information failed!!! Error message: ${
            error?.message || error
          }`
        );

        await setToCache<
          CacheEntry<{ responseData: null; responseType: string } | null>
        >(
          key,
          {
            data: error.responseType
              ? { responseData: null, responseType: error.responseType }
              : null,
            cacheValidDate: getTime(
              global.VALID_CACHE_DIFF_MILLISECONDS_ON_ERROR
            )
          },
          { maxAge: global.VALID_CACHE_DIFF_MILLISECONDS_ON_ERROR }
        );
        removeItemFromCachedUrlsState(key);
      });

    setItemToCachedUrlsState(key, promise);
  }

  if (isLoad && !cacheValidDate) {
    logger.debug(
      `REQUEST: ${requestUrl}. Data is load to cache. Data:${
        data ? JSON.stringify(data) : data
      }`
    );
    return { data: null };
  }

  if (!cacheValidDate) {
    logger.debug(
      `REQUEST: ${requestUrl}. Not have response is in the cache.  Data:${
        data ? JSON.stringify(data) : data
      }`
    );
    return { data: null };
  }
  logger.debug(
    `REQUEST: ${requestUrl}. Have ${
      haveCache && !invalidCache ? 'valid' : ''
    } response is in the cache.`
  );
  return { data };
};

const getDataFromRedis = async <T>(key: Key): Promise<CacheEntry<T> | null> => {
  const promise = getItemFromCachedUrlsState(key);
  if (promise instanceof Promise) {
    await promise;
  }
  return await getItemFromCache<CacheEntry<T>>(key);
};

interface GetCachedItemFromCacheAsyncParams<T> {
  key: Key;
  load: () => Promise<T>;
  maxAge?: MaxAge;
}

export const getCachedItemFromCacheAsync = async <T>({
  key,
  load,
  maxAge = global.MAX_CACHE_DIFF_MILLISECONDS
}: GetCachedItemFromCacheAsyncParams<T>): Promise<CacheEntry<T | null> | null> => {
  const logger = getLogger();
  const requestUrl = key[0] === '/' ? key : `/${key}`;
  const { data: cacheData, cacheValidDate } = (await getDataFromRedis<T>(
    requestUrl
  )) || { data: null };
  const invalidCache = cacheValidDate && cacheValidDate < getTime();
  const haveCache = Boolean(cacheValidDate);

  if (!cacheValidDate || invalidCache) {
    logger.debug(
      `REQUEST: ${requestUrl}. Not have ${
        haveCache && invalidCache ? 'valid' : ''
      } cache. Load information started.`
    );

    const requestData = load()
      .then(async (d) => {
        logger.debug(
          `REQUEST: ${requestUrl}. Not have ${
            haveCache && invalidCache ? 'valid' : ''
          } cache. Information successfully loaded.`
        );
        const data: CacheEntry<T> = {
          data: d,
          cacheValidDate: getTime(global.VALID_CACHE_DIFF_MILLISECONDS)
        };

        await setToCache<CacheEntry<T>>(requestUrl, data, { maxAge });
        removeItemFromCachedUrlsState(key);
        return data;
      })
      .catch(async (error) => {
        logger.debug(
          `REQUEST: ${requestUrl}. Not have ${
            haveCache && invalidCache ? 'valid' : ''
          } cache. Load information failed!!! Error message: ${
            error?.message || error
          }\`
        );`
        );
        await setToCache<CacheEntry<null>>(
          requestUrl,
          {
            data: null,
            cacheValidDate: getTime(
              global.VALID_CACHE_DIFF_MILLISECONDS_ON_ERROR
            )
          },
          { maxAge: global.VALID_CACHE_DIFF_MILLISECONDS_ON_ERROR }
        );
        removeItemFromCachedUrlsState(key);
        return null;
      });

    setItemToCachedUrlsState<CacheEntry<T> | null>(key, requestData);

    if (!cacheValidDate) {
      return requestData;
    }
  }

  logger.debug(
    `REQUEST: ${requestUrl}. Have ${
      haveCache && !invalidCache ? 'valid' : ''
    } response is in the cache.`
  );
  return { data: cacheData };
};
