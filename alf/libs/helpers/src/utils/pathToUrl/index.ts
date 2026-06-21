import { isNumber, isUndefined, mapValues, omitBy } from 'lodash-es';
import { compile } from 'path-to-regexp';

type PathToUrlParams = Record<string, string | number | undefined>;

export const pathToUrl = (path: string, params: PathToUrlParams) => {
  try {
    const stringParams = omitBy(
      mapValues(params, (value) => (isNumber(value) ? String(value) : value)),
      isUndefined
    ) as Record<string, string>;

    return compile(path)(stringParams);
  } catch (error) {
    console.error(error);

    return path;
  }
};
