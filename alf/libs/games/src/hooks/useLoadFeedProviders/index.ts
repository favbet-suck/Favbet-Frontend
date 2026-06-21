import { useEffect } from 'react';
import { useDeviceStore, useGetPlatform } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useGetUserSegments } from '@namespace/segments';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { IS_USE_PLEX_API } from '../../constants';
import { gamesStoreActions, useGamesFeed } from '../../store';
import { useFailedToLoadErrorNotification } from '../useFailedToLoadErrorNotification';

const { SET_IS_PLEX_PROVIDERS_LOADING, PLEX_GET_PROVIDERS } = gamesStoreActions;

export const useLoadFeedProviders = ({
  feedName = '',
  limit = 1
}: {
  feedName?: string;
  limit?: number;
}) => {
  const errorCallback = useFailedToLoadErrorNotification();
  const { isDesktop } = useDeviceStore();
  const { isProvidersLoading, isProvidersLoaded } =
    useGamesFeed(feedName) || {};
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
      feedName &&
      !isProvidersLoading &&
      !isProvidersLoaded &&
      IS_USE_PLEX_API &&
      userInfoLoaded
    ) {
      SET_IS_PLEX_PROVIDERS_LOADING(true, feedName);
      PLEX_GET_PROVIDERS({
        feedName,
        filter: { limit },
        platform,
        lang: language,
        userSegments,
        errorCallback
      });
    }
  }, [
    feedName,
    isDesktop,
    userSegments,
    platform,
    isProvidersLoading,
    limit,
    language,
    isProvidersLoaded,
    userInfoLoaded
  ]);

  return { isLoading: isProvidersLoading, isLoaded: isProvidersLoaded };
};
