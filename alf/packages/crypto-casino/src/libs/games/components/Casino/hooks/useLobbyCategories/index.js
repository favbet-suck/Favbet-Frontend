import { useMemo } from 'react';
import { keyBy } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import {
  useCategories,
  useGetShowWagerSlotsCategory,
  useWagerSlotsGamesCategory
} from '@namespace/games';

const useLobbyCategories = (feedName) => {
  const { lobbyCategories, casinoDynamicCategoriesIds: { wagerSlots } = {} } =
    useOtherSettings();

  const categories = useCategories(feedName);
  const categoriesById = useMemo(
    () => keyBy(categories || [], 'id'),
    [categories]
  );

  const showWagerSlotsCategory = useGetShowWagerSlotsCategory();
  const wagerSlotsCategory = useWagerSlotsGamesCategory(
    feedName,
    showWagerSlotsCategory
  );

  return useMemo(() => {
    const processCategoryId = (id) => {
      if (id === wagerSlots) {
        return showWagerSlotsCategory ? wagerSlotsCategory : null;
      }
      return categoriesById[id] || { id };
    };

    return lobbyCategories.map(processCategoryId).filter(Boolean);
  }, [
    wagerSlots,
    showWagerSlotsCategory,
    wagerSlotsCategory,
    categoriesById,
    lobbyCategories
  ]);
};

export default useLobbyCategories;
