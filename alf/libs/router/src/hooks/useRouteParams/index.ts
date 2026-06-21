import type { PathMatch } from 'react-router';
import { useLangMatch } from '../useLangMatch';

type RouteParams = Record<string, string | undefined>;

export const useRouteParams = (path = '/'): RouteParams => {
  const matchData = useLangMatch({ path }) as PathMatch<string>;

  return matchData.params ?? {};
};
