import { useEffect, useLayoutEffect, useRef } from 'react';
import { matchPath } from 'react-router';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import {
  getSessionStorageValue,
  removeLangFromPathname,
  scrollTo,
  SESSION_STORAGE_KEYS,
  setSessionStorageValue,
  waitForElement
} from '@namespace/helpers';
import { useLocation } from '@namespace/i18n';
import { CasinoTypeUnion } from '../../types';
import { useGetLobbyPageUrl } from '../useGetLobbyPageUrl';

type PrevPageScrollObjType = {
  path?: string;
  position?: number;
};

// save prev casino page position before leaving the page and scroll to this position after coming back to casino page.
// used on pages with games lists: lobby / category page / provider games page.

// isAllowAutoScrollOnlyOnce FYI: overall isAllowAutoScrollOnlyOnce should always be true. I don't see the case when we would need second auto scroll being on a same page without leaving it
// but I keep it as a parameter for now to run more tests. Initial issue happened on ua13 search page on mobile.
// there've been cases when autoscroll would work after provider change or category.
// overall seems like current logic is not working fine with latest updates to search page

export const useScrollToPrevGamesPosition = (
  gamesListId: string,
  isLogicEnabled: boolean,
  casinoType: CasinoTypeUnion | undefined,
  additionalGamesListIds: string[] | undefined = [],
  additionalyEnabledOnPages: string[] | undefined = [],
  isAllowAutoScrollOnlyOnce: boolean = false
) => {
  const { pathname } = useLocation();
  const { gamePreview, gameLauncher } = useGeneralRoutes();
  const casinoLobbyUrl = useGetLobbyPageUrl(casinoType);
  const { pathsAliases } = useOtherSettings();
  const scrollTopPositionRef = useRef<number | undefined>(undefined);
  const isAutoScrolledRef = useRef<boolean>(false);

  useEffect(() => {
    if (!isLogicEnabled) {
      return;
    }
    const prevPageScrollObj: PrevPageScrollObjType =
      getSessionStorageValue(
        SESSION_STORAGE_KEYS.CASINO_PREV_PAGE_SCROLL_TOP
      ) ?? {};

    const prevPathname = getSessionStorageValue(
      SESSION_STORAGE_KEYS.PREV_PATHNAME,
      ''
    );
    const prevPageTop =
      (prevPageScrollObj.path === pathname && prevPageScrollObj.position) || 0;
    const isPrevGamePath = [
      `/:service${gamePreview}/:provider/:gameCode/`,
      `:service${gameLauncher}/:provider/:gameCode`
    ].some((path) => matchPath({ path, end: true }, prevPathname)); // games launched on our side

    if (
      gamesListId &&
      prevPageTop &&
      (prevPathname === pathname || isPrevGamePath) &&
      (isAllowAutoScrollOnlyOnce ? !isAutoScrolledRef.current : true)
    ) {
      const elementIds = [gamesListId, ...additionalGamesListIds];

      Promise.all(elementIds.map((id) => waitForElement(`#${id}`)))
        .then(() => {
          scrollTo({
            top: prevPageTop,
            behavior: 'auto',
            timeout: 200,
            isSkipSmoothForLongDistance: true
          });

          if (isAllowAutoScrollOnlyOnce) {
            isAutoScrolledRef.current = true;
          }
        })
        .catch((error) =>
          console.error(
            `Skipped scroll to prev position. Element not found within 2s: ${error.message}. This is likely caused by delayed loading in non-prod environments like PREV. No impact expected in production.`
          )
        )
        .finally(() => {
          setSessionStorageValue(
            SESSION_STORAGE_KEYS.CASINO_PREV_PAGE_SCROLL_TOP,
            {
              path: prevPathname,
              position: 0
            }
          );
        });
    }
  }, [
    gamesListId,
    isLogicEnabled,
    pathname,
    gameLauncher,
    gamePreview,
    isAllowAutoScrollOnlyOnce
  ]);

  useLayoutEffect(() => {
    if (gamesListId) {
      const updateScrollPosition = () => {
        scrollTopPositionRef.current =
          window.scrollY || document.documentElement.scrollTop;
      };

      updateScrollPosition();
      window.addEventListener('scroll', updateScrollPosition);
      return () => {
        window.removeEventListener('scroll', updateScrollPosition);

        const top = scrollTopPositionRef.current;
        if (top && isLogicEnabled) {
          setSessionStorageValue(
            SESSION_STORAGE_KEYS.CASINO_PREV_PAGE_SCROLL_TOP,
            {
              path: pathname,
              position: top
            }
          );
        }
      };
    }
    return undefined;
  }, [isLogicEnabled, gamesListId, pathname]);

  // reset prev scroll position if leaving casino
  useEffect(() => {
    return () => {
      const formattedPathname = removeLangFromPathname(
        window.location.pathname
      );
      const isNextCasinoPage =
        formattedPathname.includes(casinoLobbyUrl) ||
        pathsAliases?.[formattedPathname] === casinoLobbyUrl ||
        additionalyEnabledOnPages.includes(formattedPathname);

      if (!isNextCasinoPage) {
        setSessionStorageValue(
          SESSION_STORAGE_KEYS.CASINO_PREV_PAGE_SCROLL_TOP,
          {
            path: pathname,
            position: 0
          }
        );
      }
    };
  }, []);
};
