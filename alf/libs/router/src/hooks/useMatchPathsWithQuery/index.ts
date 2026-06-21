import { useMemo } from 'react';
import { matchPath } from 'react-router';
import { useLocation } from '@namespace/i18n';
import { useUrlParamManager } from '../useUrlParamManager';

type Path = {
  path?: string;
  query?: Record<string, string>;
};

export const useMatchPathsWithQuery = (paths: Path[] = []): boolean => {
  const { pathname } = useLocation();
  const { getParam } = useUrlParamManager();

  return useMemo(() => {
    const matchedPath = paths.find(
      ({
        path: templatePath,
        query
      }: {
        path?: string;
        query?: Record<string, string>;
      }) => {
        // If path is provided, check path match first
        if (templatePath) {
          const pathMatch = matchPath(
            { path: templatePath, end: true },
            pathname
          );

          if (!pathMatch) {
            return false;
          }
        }

        // If no query is provided and path matched (or no path was required), return true
        if (!query) {
          return true;
        }

        // Check query match
        const queryMatch = Object.entries(query).every(([key, value]) => {
          const queryValue = getParam(key, 'query');
          const hashValue = getParam(key, 'hash', value === 'true');

          // Check if the hash itself equals the key (e.g., #wheel-of-fortune matches wheel-of-fortune: 'true')
          const hashMatchesKey = hashValue === key;

          return (
            queryValue === value ||
            hashValue === value ||
            (hashMatchesKey && value === 'true')
          );
        });

        return queryMatch;
      }
    );

    return !!matchedPath;
  }, [getParam, pathname, paths]);
};
