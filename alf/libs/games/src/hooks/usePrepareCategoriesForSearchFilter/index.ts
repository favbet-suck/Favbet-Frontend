import { useMemo } from 'react';
import { useOtherSettings } from '@namespace/cms';
import { useGamesFeed, useGetWagerSlotsGamesIds } from '../../store';
import { IGamesCategory } from '../../types';

export const usePrepareCategoriesForSearchFilter = (feedName: string) => {
  const gamesFeed = useGamesFeed(feedName);

  const { categories } = gamesFeed || {};

  const wagerSlotGamesIds = useGetWagerSlotsGamesIds(feedName);
  const { casinoDynamicCategoriesIds = {} } = useOtherSettings();

  const wagerSlotsCategoryName = casinoDynamicCategoriesIds.wagerSlots;
  const liveRtpCategoryName = casinoDynamicCategoriesIds.liveRtp;

  const preparedCategories = useMemo<{
    data: Record<string, IGamesCategory>;
    ids: string[];
  }>(
    () => ({
      ...categories,
      data: {
        ...(categories?.data ?? {}),
        [wagerSlotsCategoryName]: {
          ...(categories?.data?.[wagerSlotsCategoryName] ?? {}),
          games: wagerSlotGamesIds
        }
      },
      ids:
        categories?.ids?.filter(
          (categoryName) => categoryName !== liveRtpCategoryName
        ) || []
    }),
    [categories, wagerSlotGamesIds, wagerSlotsCategoryName, liveRtpCategoryName]
  );

  return preparedCategories;
};
