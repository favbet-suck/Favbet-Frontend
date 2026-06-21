import { useCallback, useMemo } from 'react';
import {
  type NavigateOptions,
  type To,
  useNavigate as useReactRouterNavigate
} from 'react-router';
import { isString } from 'lodash-es';
import {
  removeLangFromPathname,
  useModifyIfRouteShouldBeInModal
} from '@namespace/helpers';
import { useGetActualPrefixForPath, useI18n } from '@namespace/i18n';

export const useNavigate = () => {
  const navigate = useReactRouterNavigate();
  const { language } = useI18n();
  const getActualPrefixForPath = useGetActualPrefixForPath();
  const modifyIfRouteShouldBeInModal = useModifyIfRouteShouldBeInModal();

  const actualPrefixForPath = useMemo(
    () => getActualPrefixForPath(`/${language}`),
    [language, getActualPrefixForPath]
  );

  return useCallback(
    (path: To | number, options?: NavigateOptions) => {
      if (typeof path === 'number') {
        navigate(path);
        return;
      }

      navigate(
        isString(path)
          ? modifyIfRouteShouldBeInModal(
              `${actualPrefixForPath}${removeLangFromPathname(path)}`
            )
          : path,
        options
      );
    },
    [navigate, actualPrefixForPath, modifyIfRouteShouldBeInModal]
  );
};
