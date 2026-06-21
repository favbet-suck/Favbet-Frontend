import { useContext, useEffect, useState } from 'react';
import { SiteSettingsContext } from '@namespace/cms';
import { useDeviceStore, useGetPlatform } from '@namespace/device';
import { useGetUserSegments } from '@namespace/segments';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { gamesStoreActions, useGamesFeed, useGamesIsLoaded } from '../../store';

const { GET_GAMES, SET_IS_FEED_LOADING } = gamesStoreActions;

type SettingsType = {
  casino: {
    disabledProviders?: string[];
  };
};

export const useLoadBurgerCasinoData = ({
  feedNames = ''
}: {
  feedNames?: string;
}) => {
  const { isDesktop } = useDeviceStore();
  const { isLoading: isFeedLoading } = useGamesFeed(feedNames) || {};
  const platform = useGetPlatform();
  const isGamesLoaded = useGamesIsLoaded(feedNames, platform);
  const [settings]: [SettingsType] = useContext(SiteSettingsContext);
  const { casino = {} } = settings;
  const { disabledProviders = [] } = casino;
  const { userSegmentsNames: userSegments } = useGetUserSegments();
  const { userInfoLoaded } = useUserInfoLoaded();

  const [isLoadedBurgerFeed, setIsLoadedBurgerFeed] = useState(false); // protector recursive feed loading

  useEffect(() => {
    if (
      !isGamesLoaded &&
      !isLoadedBurgerFeed &&
      feedNames &&
      !isFeedLoading &&
      !isDesktop &&
      userInfoLoaded
    ) {
      SET_IS_FEED_LOADING(true, feedNames);

      GET_GAMES({
        disabledProviders,
        feedNames,
        platform,
        userSegments
      }).finally(() => setIsLoadedBurgerFeed(true));
    }
  }, [
    isGamesLoaded,
    disabledProviders.join('/'),
    isDesktop,
    feedNames,
    isFeedLoading,
    userSegments,
    userInfoLoaded
  ]);
};
