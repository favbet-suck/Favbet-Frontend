import { useEffect, useState } from 'react';
import { isEmpty } from 'lodash-es';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { GAMES_LIST_PAGE_SIZE, IS_USE_PLEX_API } from '../../constants';
import { useCategory, useIsFeedDataLoaded } from '../../store';
import { useGetIsCustomCategory } from '../useGetIsCustomCategory';
import { useGetLoadFeedCategoryCallback } from '../useGetLoadFeedCategoryCallback';
import { useLoadCasinoFeed } from '../useLoadCasinoFeed';

const useLoadPlexCategory = ({
  feedNames,
  categoryId,
  limit = GAMES_LIST_PAGE_SIZE,
  isSetSingleFeedCategory = false
}: {
  feedNames: string;
  categoryId: string;
  limit?: number;
  isSetSingleFeedCategory?: boolean;
}) => {
  const [isCategoryLoaded, setIsCategoryLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { userInfoLoaded } = useUserInfoLoaded();
  const categoryFromFeed = useCategory(categoryId, feedNames);
  const isCategoryLoadedWithFeed = !isEmpty(categoryFromFeed?.id); // TODO: take just categoryFromFeed after fix with empty category from devel
  const isFeedDataLoaded = useIsFeedDataLoaded(feedNames) && userInfoLoaded;
  const { isCustomCategory } = useGetIsCustomCategory(categoryId);
  const loadCategory = useGetLoadFeedCategoryCallback();

  const actualIsLoaded =
    isCategoryLoaded || isFeedDataLoaded || isCategoryLoadedWithFeed;

  useEffect(() => {
    (async () => {
      if (
        !userInfoLoaded ||
        actualIsLoaded ||
        isLoading ||
        !categoryId ||
        isCustomCategory
      ) {
        return;
      }

      setIsLoading(true);
      await loadCategory({
        feedName: feedNames,
        id: categoryId,
        filter: { offset: 0, limit },
        isSetSingleFeedCategory
      });
      setIsLoading(false);
      setIsCategoryLoaded(true);
    })();
  }, [
    feedNames,
    categoryId,
    actualIsLoaded,
    isLoading,
    isCustomCategory,
    limit,
    isSetSingleFeedCategory,
    userInfoLoaded
  ]);

  return {
    isLoading,
    isLoaded: actualIsLoaded
  };
};

export const useLoadCategory = IS_USE_PLEX_API
  ? useLoadPlexCategory
  : useLoadCasinoFeed;
