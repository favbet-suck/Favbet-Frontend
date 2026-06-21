import { useMemo } from 'react';
import { keyBy } from 'lodash-es';
import { useOtherSettings } from '@namespace/cms';
import {
  useCategories,
  useGetShowWagerSlotsCategory,
  useWagerSlotsGamesCategory
} from '@namespace/games';

const useLobbyCategories = (feedName) => {
  const { casinoDynamicCategoriesIds: { wagerSlots } = {} } =
    useOtherSettings();

  const categories = useCategories(feedName);
  const categoriesById = useMemo(
    () => keyBy(categories || [], 'id'),
    [categories]
  );
  const categoriesKeys = useMemo(
    () => Object.keys(categoriesById),
    [categoriesById]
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

    return categoriesKeys.map(processCategoryId).filter(Boolean);
  }, [
    categoriesKeys,
    wagerSlots,
    showWagerSlotsCategory,
    wagerSlotsCategory,
    categoriesById
  ]);
};

export default useLobbyCategories;
