import { useCallback } from 'react';
import { useGetPlatform } from '@namespace/device';
import { useI18n } from '@namespace/i18n';
import { useGetUserSegments } from '@namespace/segments';
import { gamesStoreActions } from '../../store';
import { PlexRequestFilterType } from '../../types';

const { PLEX_GET_CATEGORY_GAMES } = gamesStoreActions;

type LoadFeedCategoryArgsType = {
  feedName: string;
  filter: PlexRequestFilterType;
  id: string;
  isSetSingleFeedCategory?: boolean;
  errorCallback?: () => void;
};

export const useGetLoadFeedCategoryCallback = () => {
  const { language: lang } = useI18n();
  const { userSegmentsNames: userSegments } = useGetUserSegments();
  const platform = useGetPlatform();

  return useCallback(
    async ({
      feedName,
      filter,
      id,
      isSetSingleFeedCategory,
      errorCallback
    }: LoadFeedCategoryArgsType) => {
      // TODO-ML: userSegments is not yet implemented in PLEX_GET_CATEGORY_GAMES
      return PLEX_GET_CATEGORY_GAMES({
        lang,
        feedName,
        platform,
        filter,
        userSegments,
        categoryId: id,
        isSetSingleFeedCategory,
        errorCallback
      });
    },
    [lang, platform, userSegments]
  );
};
