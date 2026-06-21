import type { CategoryId, MixedCategory } from '../../../../store/types';

export const getCategory = ({
  isAllSports,
  isFavorites,
  category,
  prevCategory,
  onlyCategoryId
}: {
  isAllSports: boolean;
  isFavorites: boolean;
  category?: MixedCategory | null;
  prevCategory?: MixedCategory | null;
  onlyCategoryId: boolean;
}): MixedCategory[] | CategoryId[] => {
  if (isAllSports || isFavorites || (!category && !prevCategory)) {
    return [];
  }

  if (onlyCategoryId) {
    const categoryId = category?.categoryId ?? prevCategory?.categoryId;

    return categoryId != null ? [categoryId] : [];
  }

  const cat = category ?? prevCategory;

  return cat ? [cat] : [];
};
