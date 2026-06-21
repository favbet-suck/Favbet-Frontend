import { useCallback, useContext, useMemo } from 'react';
import { useSearchParams as useSearchParamsDom } from 'react-router';
import { ModalContext, useGeneralRoutes } from '@namespace/cms';
import {
  formatAsUriParameters,
  getSessionStorageValue,
  MODAL_QUERY_PARAMETER_NAME,
  SESSION_STORAGE_KEYS
} from '@namespace/helpers';
import { useHistory, useURLParams } from '@namespace/router';
import { USER_GROUP_TYPES } from '@namespace/user';

let authSuccessCallbacks: (() => void)[] = [];
let authCancelCallbacks: (() => void)[] = [];

export const useAuthorizationModal = (
  deletePlayModeOnClose: boolean = true
) => {
  const urlParams = useURLParams();
  const { redirectUrl, playMode } = urlParams || {};
  const closeAsGoBack = Boolean(urlParams?.['reload-iframe']);

  const [searchParams, setSearchParams] = useSearchParamsDom();

  const params = formatAsUriParameters({
    playMode
  });

  const { replace, goBack } = useHistory();
  const { home } = useGeneralRoutes();
  const modalContext = useContext<{
    rootPageContext?: {
      page?: { pageConfig?: { userSegments?: keyof typeof USER_GROUP_TYPES } };
    };
  }>(ModalContext);

  const { rootPageContext } = modalContext || {};

  const userSegments = useMemo(
    () => rootPageContext?.page?.pageConfig?.userSegments,
    [rootPageContext]
  );

  const runCallbacks = useCallback((isTriggeredFromLoginSuccess?: boolean) => {
    if (isTriggeredFromLoginSuccess) {
      authSuccessCallbacks.forEach((callback) => callback());
    } else {
      authCancelCallbacks.forEach((callback) => callback());
    }

    authSuccessCallbacks = [];
    authCancelCallbacks = [];
  }, []);

  const close = useCallback(
    (isTriggeredFromLoginSuccess?: boolean) => {
      const prevPathname = getSessionStorageValue(
        SESSION_STORAGE_KEYS.PREV_PATHNAME,
        ''
      );

      runCallbacks(isTriggeredFromLoginSuccess);

      // If deposit modal was opened via third-party link that added a history entry,
      // pop that entry on cancel to avoid duplicate game entries in history.
      if (!isTriggeredFromLoginSuccess && closeAsGoBack) {
        goBack();
        return;
      }

      if (isTriggeredFromLoginSuccess && redirectUrl) {
        replace(`${redirectUrl}${params ? `?${params}` : ''}`);
      } else if (
        isTriggeredFromLoginSuccess ||
        (userSegments &&
          (userSegments.length === 0 ||
            userSegments.includes(USER_GROUP_TYPES.GUEST) ||
            userSegments.includes(USER_GROUP_TYPES.ALL)))
      ) {
        searchParams.delete(MODAL_QUERY_PARAMETER_NAME);
        searchParams.delete('redirectUrl');
        searchParams.delete('from');
        searchParams.delete('tab');
        searchParams.delete('promo-code');

        if (deletePlayModeOnClose) {
          searchParams.delete('playMode');
        }

        setSearchParams(searchParams, {
          replace: true
        });
      } else if (prevPathname) {
        goBack();
      } else {
        replace(home);
      }
    },
    [
      runCallbacks,
      searchParams,
      setSearchParams,
      closeAsGoBack,
      redirectUrl,
      params,
      userSegments,
      replace,
      home,
      goBack,
      deletePlayModeOnClose
    ]
  );

  const onUserAuthSuccess = useCallback((callback: () => void) => {
    authSuccessCallbacks.push(callback);
  }, []);

  const onUserAuthCancel = useCallback((callback: () => void) => {
    authCancelCallbacks.push(callback);
  }, []);

  return useMemo(
    () => ({
      close,
      onUserAuthSuccess,
      onUserAuthCancel
    }),
    [close, onUserAuthSuccess, onUserAuthCancel]
  );
};
