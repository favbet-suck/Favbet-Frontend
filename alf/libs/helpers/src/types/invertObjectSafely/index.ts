import { invert } from 'lodash-es';

export function invertObjectSafely<T extends Record<string, string>>(
  obj: T
): { [K in keyof T as T[K]]: K } {
  // eslint-disable-next-line no-use-before-define
  const result = invert(obj) as { [K in keyof T as T[K]]: K };

  return result;
}
