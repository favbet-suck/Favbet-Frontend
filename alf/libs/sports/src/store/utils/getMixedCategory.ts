import type { Category, MixedCategory } from '../types';

export const getMixedCategory = (
  preMatchCategory?: Category,
  liveCategory?: Category
): MixedCategory | null => {
  if (!preMatchCategory && !liveCategory) {
    return null;
  }

  const mergedCategory = { ...preMatchCategory, ...liveCategory } as Category;

  return {
    ...mergedCategory,
    sportSlug: mergedCategory.categoryId,
    sportName: mergedCategory.categoryName,
    sportId: mergedCategory.categoryId,
    eventCount:
      (preMatchCategory?.eventCount ?? 0) + (liveCategory?.eventCount ?? 0)
  };
};
