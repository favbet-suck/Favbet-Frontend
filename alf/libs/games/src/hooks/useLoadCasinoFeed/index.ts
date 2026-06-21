import { useContext, useEffect } from 'react';
import { SiteSettingsContext } from '@namespace/cms';
import { useDeviceStore, useGetPlatform } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useGetUserSegments } from '@namespace/segments';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { IS_USE_PLEX_API } from '../../constants';
import { gamesStoreActions, useGamesFeed, useGamesIsLoaded } from '../../store';

const {
  SET_IS_FEED_LOADING,
  GET_GAMES,
  PLEX_GET_CATEGORIES,
  SET_IS_PLEX_CATEGORIES_LOADING
} = gamesStoreActions;

type SiteSettingContextType = {
  casino?: {
    disabledProviders?: string[];
  };
};

const useLoadCasinoFeedOld = ({
  feedNames = '',
  condition = true
}: {
  feedNames?: string;
  condition?: boolean;
}) => {
  const { isDesktop } = useDeviceStore();

  const { isLoading, isLoaded } = useGamesFeed(feedNames);
  const platform = useGetPlatform();
  const isGamesLoaded = useGamesIsLoaded(feedNames, platform);
  const [settings]: [SiteSettingContextType] = useContext(SiteSettingsContext);
  const { casino = {} } = settings;
  const { disabledProviders = [] } = casino;
  const { userSegmentsNames: userSegments } = useGetUserSegments();
  const { userInfoLoaded } = useUserInfoLoaded();

  useEffect(() => {
    if (
      condition &&
      !isGamesLoaded &&
      feedNames &&
      !isLoading &&
      userInfoLoaded
    ) {
      SET_IS_FEED_LOADING(true, feedNames);
      GET_GAMES({
        disabledProviders,
        feedNames,
        platform,
        userSegments
      });
    }
  }, [
    condition,
    isGamesLoaded,
    disabledProviders.join('/'),
    feedNames,
    isDesktop,
    isLoading,
    userSegments,
    userInfoLoaded
  ]);

  return { isLoading, isLoaded };
};

const noop = () => {};

const useLoadFeedCategories = ({
  feedNames: feedName = '',
  limit = 36,
  condition = true,
  errorCallback = noop
}) => {
  const { isDesktop } = useDeviceStore();
  const {
    isCategoriesLoading,
    isCategoriesLoaded,
    loadedFeedLang: currentLang
  } = useGamesFeed(feedName);
  const platform = useGetPlatform();
  // TODO logic for disabledProviders ?
  // const [settings] = useContext(SiteSettingsContext);
  // const { casino = {} } = settings;
  // const { disabledProviders = [] } = casino;
  const { language } = useI18n();
  const { userSegmentsNames: userSegments } = useGetUserSegments();
  const { userInfoLoaded } = useUserInfoLoaded();

  useEffect(() => {
    if (
      userInfoLoaded &&
      condition &&
      feedName &&
      !isCategoriesLoading &&
      (!isCategoriesLoaded || currentLang !== language)
    ) {
      SET_IS_PLEX_CATEGORIES_LOADING(true, feedName);

      PLEX_GET_CATEGORIES({
        lang: language,
        feedName,
        platform,
        filter: { limit },
        userSegments,
        errorCallback
      });
    }
  }, [
    condition,
    feedName,
    isDesktop,
    userSegments,
    platform,
    limit,
    language,
    isCategoriesLoading,
    isCategoriesLoaded,
    userInfoLoaded
  ]);

  return { isLoading: isCategoriesLoading, isLoaded: isCategoriesLoaded };
};

export const useLoadCasinoFeed = IS_USE_PLEX_API
  ? useLoadFeedCategories
  : useLoadCasinoFeedOld;
