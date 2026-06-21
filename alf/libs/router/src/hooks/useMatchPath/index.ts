import { matchPath, type PathMatch } from 'react-router';
import { isEmpty } from 'lodash-es';
import { useLocation } from '@namespace/i18n';

type MatchParams = Record<string, string | undefined>;

type UseMatchPathOptions = {
  isReturnFullMatch?: boolean;
  catchAll?: boolean;
};

export const useMatchPath = (
  paths: string[] = [],
  { isReturnFullMatch, catchAll = false }: UseMatchPathOptions = {}
): MatchParams | PathMatch<string> => {
  const { pathname } = useLocation();

  return paths
    .filter((path) => path != null)
    .reduce((acc, currentPath) => {
      const match = matchPath(
        { path: catchAll ? `${currentPath}/*` : currentPath },
        pathname
      );

      if (match && !isEmpty(match)) {
        return isReturnFullMatch ? match : (match.params ?? acc);
      }

      return acc;
    }, {});
};
