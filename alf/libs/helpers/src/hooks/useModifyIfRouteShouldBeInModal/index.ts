import { useCallback, useContext } from 'react';
import { SiteSettingsContext } from '@namespace/cms/src/store/siteSettings/context';
import { MODAL_QUERY_PARAMETER_NAME } from '../../constants';
import { removeLangFromPathname } from '../../utils/removeLangFromPathname';
import { useURLParamsPrefix } from '../useURLParamsPrefix';

/**
 * This function determines if a specific route should be
 * opened as a modal. It appends a query parameter
 * `route-in-modal={route}` to the URL.
 */
export const useModifyIfRouteShouldBeInModal = () => {
  const [siteSettings] = useContext(SiteSettingsContext);

  const { routesAsModalOnly }: { routesAsModalOnly: string[] } =
    siteSettings || {};
  const paramsPrefix = useURLParamsPrefix();

  return useCallback(
    (path: string) => {
      const pathWithoutLanguage = removeLangFromPathname(path);
      if (
        routesAsModalOnly &&
        routesAsModalOnly.some((route) => pathWithoutLanguage.startsWith(route))
      ) {
        const [route, searchParams] = pathWithoutLanguage.split('?');
        const searchState = new URLSearchParams(searchParams);

        searchState.append(MODAL_QUERY_PARAMETER_NAME, route);

        return `${window.location.search || ''}${paramsPrefix}${searchState.toString()}`;
      }

      return path;
    },
    [routesAsModalOnly, paramsPrefix]
  );
};
