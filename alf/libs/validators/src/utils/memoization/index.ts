import { identity } from 'lodash-es';

type MemoizationOptions<T, R> = {
  cache?: Record<string, R>;
  generateCacheKey?: (value: T) => string;
};

const memoization = <T, R>(
  fn: (value: T) => Promise<R>,
  { cache = {}, generateCacheKey = identity }: MemoizationOptions<T, R> = {}
): ((value: T) => Promise<R>) => {
  const localCache = cache;

  return async (value: T): Promise<R> => {
    const key = generateCacheKey(value);

    if (key in localCache) {
      return localCache[key];
    }

    const result = await fn(value);
    localCache[key] = result;

    return result;
  };
};

export default memoization;
