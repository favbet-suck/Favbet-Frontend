import { useMemo } from 'react';
import { useGeneralRoutes } from '@namespace/cms';
import { usePrepareCollectionsCategories } from '@namespace/games';

export const useWidgetCategoriesWithLink = (casinoType) => {
  const { collections } = useGeneralRoutes();
  const preparedCategories = usePrepareCollectionsCategories(casinoType);

  return useMemo(() => {
    return preparedCategories.map((category) => ({
      ...category,
      link: `${collections}/${category.id}`
    }));
  }, [preparedCategories, collections]);
};
