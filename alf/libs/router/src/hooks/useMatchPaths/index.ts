import { matchPath, type PathPattern } from 'react-router';
import { useLocation } from '@namespace/i18n';

type MatchPathsOptions = Omit<PathPattern<string>, 'path'>;

/**
 * Return the first matched path in the list or undefined if nothing matched.
 */
export const useMatchPaths = (
  paths: string[] = [],
  options?: MatchPathsOptions
): string | undefined => {
  const { pathname } = useLocation();

  return paths.find((path) =>
    matchPath(options ? { path, ...options } : path, pathname)
  );
};
