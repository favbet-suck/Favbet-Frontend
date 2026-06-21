import { forwardRef } from 'react';
import clsx from 'clsx';
import { descend, map, pathOr, pipe, prop, sort } from 'ramda';
import { Box } from '@alf/uikit';
import {
  useCategories,
  useCategoriesIds,
  useSportsbookStore
} from '../../store';
import { Category } from './Category';

import styles from './index.module.css';

export const Categories = forwardRef((props, ref) => {
  const {
    categoryRoute,
    serviceId,
    sportSlug,
    activeCategoryId,
    withIcon,
    classNames: { containerClassName, itemClassName } = {}
  } = props;
  const favoritesCategories = useSportsbookStore(
    pathOr([], ['favorites', 'categories'])
  );
  const categoriesIds = useCategoriesIds(serviceId);
  const categoriesData = useCategories(serviceId);

  const sortedCategories = pipe(
    map((cId) => categoriesData[cId]),
    map((category) => ({
      ...category,
      isPinned: favoritesCategories.includes(category.categoryId)
    })),
    sort(descend(prop('isPinned')))
  )(categoriesIds);

  return (
    <Box
      ref={ref}
      direction="column"
      className={clsx(styles.container, containerClassName)}
    >
      {sortedCategories.map(({ categoryId, isPinned }) => (
        <Category
          key={`sportMenuCategory-${categoryId}`}
          serviceId={serviceId}
          categoryId={categoryId}
          isActive={categoryId === activeCategoryId}
          basePath={`${categoryRoute}/${sportSlug}`}
          withIcon={withIcon}
          isPinned={isPinned}
          className={itemClassName}
        />
      ))}
    </Box>
  );
});
