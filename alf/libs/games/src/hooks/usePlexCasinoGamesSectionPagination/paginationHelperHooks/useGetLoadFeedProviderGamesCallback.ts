import { useCallback } from 'react';
import { useGetPlatform } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useGetUserSegments } from '@namespace/segments';
import { gamesStoreActions } from '../../../store';
import { PlexRequestFilterType } from '../../../types';

const { PLEX_GET_PROVIDER_GAMES } = gamesStoreActions;

type LoadFeedProviderGamesArgsType = {
  feedName?: string;
  filter: PlexRequestFilterType;
  id: string;
  errorCallback?: () => void;
  isSetSingleProviderGames?: boolean;
};

export const useGetLoadFeedProviderGamesCallback = () => {
  const { language: lang } = useI18n();
  const { userSegmentsNames: userSegments } = useGetUserSegments();
  const platform = useGetPlatform();

  return useCallback(
    ({
      feedName = '',
      filter,
      id,
      errorCallback,
      isSetSingleProviderGames
    }: LoadFeedProviderGamesArgsType) => {
      return PLEX_GET_PROVIDER_GAMES({
        lang,
        feedName,
        platform,
        filter,
        userSegments,
        providerId: id,
        errorCallback,
        isSetSingleProviderGames
      });
    },
    [lang, platform, userSegments]
  );
};
