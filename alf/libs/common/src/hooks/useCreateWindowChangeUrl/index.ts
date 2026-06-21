import { useCallback, useEffect } from 'react';
import {
  useGetActualPrefixForPath,
  useI18n,
  useLocation
} from '@namespace/i18n';
import { useHistory as useI18nHistory, useNavigate } from '@namespace/router';

declare global {
  interface Window {
    changeUrl?: (path: string, options?: { pathWithLang?: boolean }) => void;
  }
}

const normalizePath = (path = ''): string =>
  path
    .split('/')
    .filter((i) => i.length)
    .join('/');

export const useCreateWindowChangeUrl = (): void => {
  const navigate = useNavigate();
  const history = useI18nHistory();
  const { pathname } = useLocation();
  const { language } = useI18n();
  const getActualPrefixForPath = useGetActualPrefixForPath();

  const changeUrl = useCallback(
    (
      path: string,
      options: { pathWithLang?: boolean } = { pathWithLang: false }
    ) => {
      const { pathWithLang } = options;

      const currentUrl = pathWithLang
        ? `${getActualPrefixForPath(`/${language}`)}${pathname}`
        : pathname;

      if (normalizePath(currentUrl) !== normalizePath(path)) {
        if (pathWithLang) {
          navigate(path);
        } else {
          history.push(path);
        }
      }
    },
    [navigate, history, language, pathname, getActualPrefixForPath]
  );

  useEffect(() => {
    window.changeUrl = changeUrl;
  }, [changeUrl]);
};
