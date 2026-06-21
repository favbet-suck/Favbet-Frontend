import { useMemo } from 'react';
import { matchPath } from 'react-router';
import { useOtherSettings } from '@namespace/cms';
import {
  formatAsUriParameters,
  getSessionStorageValue,
  SESSION_STORAGE_KEYS
} from '@namespace/helpers';
import { useSearchParams } from '@namespace/router';

export const useGetGameGoBackPath = (casinoLobbyUrl: string) => {
  const prevPathname: string = getSessionStorageValue(
    SESSION_STORAGE_KEYS.PREV_PATHNAME,
    ''
  );
  const { backTo, prevPage, prevQuery, prevProviders, prevCategories } =
    useSearchParams();
  const { pathsAliases } = useOtherSettings();

  const isPrevCasinoPathname = Boolean(
    matchPath({ path: `${casinoLobbyUrl}/*`, end: true }, prevPathname) ||
      pathsAliases?.[prevPathname] === casinoLobbyUrl
  );

  const prevPathnameWithParams = `${prevPathname}?${formatAsUriParameters({
    page: prevPage,
    query: prevQuery,
    providers: prevProviders,
    categories: prevCategories
  })}`.replace(/\?$/, '');

  const gameGoBackPath = useMemo<string>(() => {
    if (backTo) {
      return backTo;
    }

    return isPrevCasinoPathname ? prevPathnameWithParams : casinoLobbyUrl;
  }, [casinoLobbyUrl, isPrevCasinoPathname, prevPathnameWithParams, backTo]);

  return {
    gameGoBackPath,
    isPrevCasinoPathname
  };
};
