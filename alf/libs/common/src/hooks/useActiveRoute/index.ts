import { useCallback } from 'react';
import { matchPath, useLocation } from 'react-router';
import { useI18n } from '@namespace/i18n';

type UseActiveRouteResult = {
  isMatchingRoute: (pattern: string) => boolean;
};

export const useActiveRoute = (): UseActiveRouteResult => {
  const { language } = useI18n();
  const { pathname } = useLocation();

  const isMatchingRoute = useCallback(
    (pattern: string) => !!matchPath(`${language}${pattern}`, pathname),
    [language, pathname]
  );

  return { isMatchingRoute };
};
