import {
  ComponentType,
  ReactNode,
  useContext,
  useEffect,
  useRef,
  useState
} from 'react';
import {
  getPageComponentTypes,
  getPageConfigWrapperTypes,
  PageComponentsProvider,
  PageContext,
  useGeneralRoutes,
  useOtherSettings,
  useRAMPageCache,
  useSeoBatchPageCache
} from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import {
  getCookie,
  getSessionStorageValue,
  removeCookie,
  removeSessionStorageItem,
  SESSION_STORAGE_KEYS,
  setCookie,
  usePrevious
} from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useRoutesAsModalOnly } from '@namespace/page-in-modal';
import { useDynamicAuthRouterReplacer, useHistory } from '@namespace/router';
import {
  useGetUserSegments,
  useUserSegmentsIncludes
} from '@namespace/segments';
import { USER_GROUP_TYPES } from '@namespace/user';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import {
  IS_WIDGET,
  POST_MESSAGE_TYPES,
  usePostMessage
} from '@namespace/widget';
import { prerequestAsyncComponents } from '../../utils/prerequestAsyncComponents';
import { pageWrappersMap } from '../Page/wrappersMap';
import useGetPaths from './useGetPaths';

const { LOGIN } = POST_MESSAGE_TYPES;

const GUEST_LAST_SEEN_TIME_LIMIT = 5 * 60 * 1000; // 5 min
const GUEST_COOKIE_TIME = 60 ** 2 * 1000; // 60 min

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'pages'
);

type ComponentEntry = {
  async: boolean;
  request: () => Promise<ComponentType>;
};

type PageRouterWrapperProps = {
  FALLBACK_PAGES: Record<string, unknown>;
  children?: ReactNode;
  pagePath?: string;
  componentsMap: Record<string, ComponentEntry | ComponentType>;
};

export const PageRouterWrapper = ({
  FALLBACK_PAGES,
  children,
  pagePath,
  componentsMap
}: PageRouterWrapperProps) => {
  const { isLoggedIn, userInfoLoaded } = useUserInfoLoaded();
  const isFastLoggedIn = getSessionStorageValue(
    SESSION_STORAGE_KEYS.IS_FAST_LOGGED_IN
  );
  const adjustDynamicAuthRoute = useDynamicAuthRouterReplacer();
  const routesAsModalOnly = useRoutesAsModalOnly();

  const { pageType } = useDeviceStore();
  const { setState, ...state } = useContext<{
    setState: (state: Record<string, unknown>) => void;
  }>(PageContext);
  const [componentsMapState, setPageComponentsMapState] =
    useState(componentsMap);
  const { home, lobby, login, register } = useGeneralRoutes();
  const { push, replace } = useHistory();
  const { postMessage } = usePostMessage();
  const { language } = useI18n();
  const { isRedirectToRegisterIfPageNotAllowedBySegment } = useOtherSettings();

  const [pathname, rootPath] = useGetPaths(pagePath);

  const guestLastSeenTimeValue = getCookie('guestLastSeenTime');
  const guestLastSeenTime =
    typeof guestLastSeenTimeValue === 'string' ? guestLastSeenTimeValue : null;

  const [getBatchPage] = useRAMPageCache({
    FALLBACK_PAGES,
    platform: pageType,
    language
  });
  const [getSeoBatchPageConfig] = useSeoBatchPageCache();
  const previousPathname = usePrevious(pathname);
  const previousPlatform = useRef(pageType);
  const previousLangRef = useRef<string>(language);
  const { allSegmentsNames } = useGetUserSegments();
  // This hack needed, because setPageState executes in effect before
  // it gets new version of filterSegments with updated segments
  // can be reproduced with redirect after login from guest page to page with user segments.
  const filterSegmentsRef = useRef<(segments: string[]) => boolean>(undefined);
  filterSegmentsRef.current = useUserSegmentsIncludes();

  const setPageState = (newState: {
    page: {
      pageConfig?: {
        userSegments?: string[];
        [key: string]: unknown;
      };
      [key: string]: unknown;
    };
    seoConfig?: unknown;
  }) => {
    const { userSegments = [] } = newState.page?.pageConfig || {};

    if (userInfoLoaded) {
      const isPageIncludedInSegments =
        filterSegmentsRef.current?.(userSegments);
      if (!isPageIncludedInSegments) {
        const shouldRedirectToLoginPage =
          !isLoggedIn && userSegments.includes(USER_GROUP_TYPES.USER);

        if (shouldRedirectToLoginPage) {
          if (IS_WIDGET) {
            postMessage(LOGIN);
          } else {
            const redirectPage = isRedirectToRegisterIfPageNotAllowedBySegment
              ? register
              : login;
            const authUrl = adjustDynamicAuthRoute(redirectPage);
            const isAuthUrlInModal = routesAsModalOnly.includes(
              authUrl.replace(/\/$/, '')
            );

            if (isAuthUrlInModal) {
              // we need this in cases where we open an authorization page in modal
              // from the protected page and that page should have the updated state
              setState({ ...state, ...newState });
            }

            replace(authUrl);
          }
        } else {
          push(home);
        }

        return;
      }
      setState({ ...state, ...newState });
    } else if (!userSegments.length) {
      setState({ ...state, ...newState });
    }
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [config, seoConfig] = await Promise.all([
        getBatchPage({
          rootPath,
          pathname,
          formFactor: pageType,
          isPathnameChanged:
            !isUsePlex && previousPathname && pathname !== previousPathname,
          isPlatformChanged: isUsePlex && previousPlatform.current !== pageType,
          isLanguageChanged: isUsePlex && previousLangRef.current !== language
        }),
        isUsePlex
          ? Promise.resolve({})
          : getSeoBatchPageConfig({ pathname, rootPath })
      ]);

      if (!userInfoLoaded || cancelled) {
        return () => {};
      }

      if (
        pathname.replace(/\/$/, '') === lobby &&
        lobby !== home &&
        userInfoLoaded
      ) {
        if (!isLoggedIn) {
          if (
            guestLastSeenTime &&
            Date.now() - parseInt(guestLastSeenTime, 10) >
              GUEST_LAST_SEEN_TIME_LIMIT
          ) {
            removeCookie('guestLastSeenTime');

            if (pathname.replace(/\/$/, '') !== home) {
              return push(home);
            }
          }

          setCookie('guestLastSeenTime', Date.now().toString(), {
            expires: new Date(new Date().getTime() + GUEST_COOKIE_TIME)
          });
        } else if (isLoggedIn) {
          return push(home);
        }
      }

      // update prev language for correct batch page config via Plex
      if (isUsePlex && previousLangRef.current !== language) {
        previousLangRef.current = language;
      }

      if (config) {
        // todo: temporary solution with contextTypes and wrapperTypes,
        //  should be done on CMS side

        // page requiered wrappers and componets
        const wrapperTypes = getPageConfigWrapperTypes(config);
        const pageComponentTypes = getPageComponentTypes(config);

        // Prereqeust async wrappers and components that we extracted from the main bundle
        const [wrappers, resolvedAsyncComponents] = await Promise.all([
          prerequestAsyncComponents(
            wrapperTypes,
            pageWrappersMap as Record<string, ComponentEntry | ComponentType>
          ),
          prerequestAsyncComponents(pageComponentTypes, componentsMap, true)
        ]);

        setPageComponentsMapState((prev) => ({
          ...prev,
          ...resolvedAsyncComponents
        }));

        // DISABLED DUE TO UA-5073 task
        // const { pageConfig: { userGroup, userSegments } = {} } = config || {};
        // const existSegments = userSegments.filter((e) =>
        //   allSegmentsNames.includes(e)
        // );
        // if (userInfoLoaded) {
        //   if (!existSegments?.length && existSegments === undefined) {
        //     if (
        //       isLoggedIn &&
        //       userGroup === USER_GROUP_TYPES.GUEST
        //     ) {
        //       return push(home);
        //     }
        //
        //     if (
        //       !isLoggedIn &&
        //       userGroup === USER_GROUP_TYPES.USER
        //     ) {
        //       if (IS_WIDGET) {
        //         return postMessage(LOGIN);
        //       }
        //       return push(login);
        //     }
        //   }
        // }

        setPageState({
          page: { ...config, wrapperTypes, wrappers },
          seoConfig
        });
      } else if (rootPath.length === 1) {
        return push(lobby);
      } else {
        setPageState({
          page: {},
          seoConfig
        });
      }

      removeSessionStorageItem(SESSION_STORAGE_KEYS.IS_FAST_LOGGED_IN);
      return null;
    })();

    return () => {
      cancelled = true;
    };
    // Don't use userRole for effect dependency
    // if someone what to change role than he must to redirect to properly page by himself
  }, [
    rootPath,
    pageType,
    pathname,
    home,
    login,
    lobby,
    userInfoLoaded,
    allSegmentsNames?.length,
    isFastLoggedIn,
    language
  ]);

  useEffect(() => {
    previousPlatform.current = pageType;
    previousLangRef.current = language;
  }, [language, pageType]);

  return (
    <PageComponentsProvider componentsMap={componentsMapState}>
      {children}
    </PageComponentsProvider>
  );
};
