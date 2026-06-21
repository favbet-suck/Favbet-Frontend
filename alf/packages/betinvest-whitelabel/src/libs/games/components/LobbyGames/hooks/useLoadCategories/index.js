import { useCallback, useEffect, useState } from 'react';
import {
  GAMES_LIST_PAGE_SIZE,
  useGetLoadFeedCategoryCallback,
  useGetLobby
} from '@namespace/games';

export const useLoadCategories = ({
  feedName,
  categories,
  casinoType,
  limit = GAMES_LIST_PAGE_SIZE,
  isSetSingleFeedCategory = false
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const { isCategoriesLoaded = false } = useGetLobby(casinoType) || {};

  const loadCategory = useGetLoadFeedCategoryCallback(casinoType);

  const loadCategories = useCallback(async () => {
    if (isCategoriesLoaded || isLoading) {
      return;
    }

    try {
      setIsLoading(true);

      const loadPromises = categories.map((id) =>
        loadCategory({
          id,
          feedName,
          filter: { offset: 0, limit },
          isSetSingleFeedCategory
        })
      );

      await Promise.all(loadPromises);
    } catch (err) {
      console.error('Failed to load categories:', err);
    } finally {
      setIsLoading(false);
    }
  }, [
    limit,
    feedName,
    isCategoriesLoaded,
    categories,
    isSetSingleFeedCategory,
    loadCategory
  ]);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  return !isLoading;
};
