import { useEffect, useState } from 'react';
import type { CategoryId, MixedCategory } from '../../store/types';
import { useCyberSportGetPathParams } from '../useCyberSportGetPathParams';
import { getCategory } from './utils';

// todo change return type to MixedCategory | CategoryId without Array
export const useGetActualCyberSportCategory = (
  {
    onlyCategoryId
  }: {
    onlyCategoryId: boolean;
  } = { onlyCategoryId: false }
): MixedCategory[] | CategoryId[] => {
  const {
    category,
    isAllSports: allSports,
    isFavorites
  } = useCyberSportGetPathParams();
  const [isAllSports] = useState(allSports);
  const [prevCategory, setPrevCategoryId] = useState(
    !isAllSports && !isFavorites ? category : null
  );
  const categoryId = category?.categoryId;
  useEffect(() => {
    if (!isAllSports && !isFavorites && category) {
      setPrevCategoryId(category);
    }
  }, [isAllSports, isFavorites, categoryId, setPrevCategoryId]);

  return getCategory({
    onlyCategoryId,
    isAllSports,
    isFavorites,
    category,
    prevCategory
  });
};
