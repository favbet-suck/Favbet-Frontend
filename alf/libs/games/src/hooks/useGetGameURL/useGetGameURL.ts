import { useCallback } from 'react';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { REDIRECT_PARAM } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { formatAsUriParameters } from '@namespace/helpers';
import {
  useDynamicAuthRouterReplacer,
  useSearchParams
} from '@namespace/router';
import { useIsLoggedIn } from '@namespace/user/src/store';
import { DEMO_MODE, REAL_MODE } from '../../constants';
import { GetGameURLType } from './types';

const getLaunchLink = (link: string, isHighlightSeparately?: boolean) =>
  isHighlightSeparately
    ? `${link}&highlightSeparately=${isHighlightSeparately}`
    : link;

export const useGetGameURL = () => {
  const { isDesktop }: { isDesktop: boolean } = useDeviceStore();
  const isLoggedIn = useIsLoggedIn();
  const { gameLauncher, login, gamePreview, register } = useGeneralRoutes();
  const {
    highlightSeparately: isHighlightSeparately,
    page,
    query,
    prevPage,
    providers,
    categories
  } = useSearchParams();
  const adjustDynamicAuthRoute = useDynamicAuthRouterReplacer();
  const { isRedirectToRegisterIfPageNotAllowedBySegment } = useOtherSettings();

  return useCallback<GetGameURLType>(
    (
      {
        gameCode,
        gameProvider,
        playMode,
        serviceURL,
        type,
        isUnavailableToPlay,
        backTo,
        provideQueriesToLoginURL,
        launchInfo
      },
      { isPlayModeInSearch = true } = {}
    ) => {
      const launcherLink = isDesktop ? gamePreview : gameLauncher;
      const redirectPage = isRedirectToRegisterIfPageNotAllowedBySegment
        ? register
        : login;
      const authRoute = adjustDynamicAuthRoute(redirectPage);

      const launchLoginLinkQuery = formatAsUriParameters({
        ...(provideQueriesToLoginURL || {}),
        ...{ playMode: isPlayModeInSearch ? playMode : undefined }
      });
      const launchLoginLink = `${authRoute}?${REDIRECT_PARAM}${serviceURL}${launcherLink}/${gameProvider}/${gameCode}${
        launchLoginLinkQuery
          ? encodeURIComponent(`?${launchLoginLinkQuery}`)
          : ''
      }`;

      const launchLinkQuery = formatAsUriParameters({
        playMode:
          isPlayModeInSearch && playMode === REAL_MODE ? playMode : undefined,
        backTo: backTo || undefined,
        prevPage: page || prevPage,
        prevQuery: query,
        launchInfo,
        prevProviders: providers,
        prevCategories: categories
      });

      const launchLink = `${serviceURL}${launcherLink}/${gameProvider}/${gameCode}${
        launchLinkQuery ? `?${launchLinkQuery}` : ''
      }`;

      const previewLink =
        `${serviceURL}${gamePreview}/${gameProvider}/${gameCode}?${formatAsUriParameters(
          {
            isUnavailableToPlay: isUnavailableToPlay ? 1 : undefined,
            prevPage: page,
            prevQuery: query,
            prevProviders: providers,
            prevCategories: categories
          }
        )}`.replace(/\?$/, ''); // remove "?" from the end of the string if no params given
      const previewLoginLink = `${authRoute}?${REDIRECT_PARAM}${previewLink}`;

      if (playMode && launcherLink && type === 'launch') {
        if ((playMode === REAL_MODE && isLoggedIn) || playMode === DEMO_MODE) {
          return getLaunchLink(launchLink, isHighlightSeparately);
        }
        return getLaunchLink(launchLoginLink, isHighlightSeparately);
      }

      if (gamePreview && gameCode && type === 'preview') {
        return previewLink;
      }

      if (gamePreview && gameCode && type === 'previewLogin') {
        return previewLoginLink;
      }

      return serviceURL;
    },
    [
      isDesktop,
      gameLauncher,
      gamePreview,
      isLoggedIn,
      login,
      isHighlightSeparately,
      page,
      query,
      prevPage,
      providers?.join(','),
      categories?.join(',')
    ]
  );
};
