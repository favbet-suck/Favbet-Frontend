import type { PathMatch } from 'react-router';
import { useLangMatch } from '../useLangMatch';

const optionalMap = (params: string) => params.slice(0, -1).split('/');

export const useRouteOptionalParams = (path = '/') => {
  const matchData = useLangMatch({ path }) as PathMatch<string>;
  const params = matchData && matchData.params ? matchData.params : {};

  const { '*': other, ...rest } = params;

  return {
    ...rest,
    ...(other && other.length > 0 && { optional: optionalMap(other) })
  };
};
