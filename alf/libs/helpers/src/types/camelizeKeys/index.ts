import { camelizeKeys as humpsCamelizeKeys } from 'humps';

export function camelizeKeys<T>(obj: T): T {
  return humpsCamelizeKeys(obj) as T;
}
