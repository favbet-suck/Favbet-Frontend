import { useMemo } from 'react';
import { isEmpty } from 'lodash-es';

export const useFilterCategories = ({ categories, categoriesIds = [] }) => {
  const normalizedCategoriesIds = useMemo(
    () => (Array.isArray(categoriesIds) ? categoriesIds : [categoriesIds]),
    [categoriesIds]
  );

  return useMemo(() => {
    if (isEmpty(normalizedCategoriesIds)) {
      return categories;
    }

    return normalizedCategoriesIds.reduce((acc, categoryId) => {
      const category = categories.find((cat) => cat.id === categoryId);

      if (category) {
        acc.push(category);
      }

      return acc;
    }, []);
  }, [categories, normalizedCategoriesIds]);
};
