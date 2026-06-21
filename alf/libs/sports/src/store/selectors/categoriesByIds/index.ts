import { prop } from 'ramda';
import { shallow } from 'zustand/shallow';
import { createSbSelector, useSportsbookSelector } from '../../store';
import type { CategoryId, ServiceId, SportsBook } from '../../types';

export const selectCategoriesByIds = (
  categoryIds: CategoryId[],
  serviceId: ServiceId
) =>
  createSbSelector(
    [prop<SportsBook, 'categories'>('categories')],
    (categories) =>
      categoryIds
        .map((categoryId) => categories[serviceId]?.data[categoryId])
        .filter(Boolean)
  );

export const useCategoriesByIds = (
  activeCategoriesIds: CategoryId[],
  serviceId: ServiceId
) =>
  useSportsbookSelector(
    selectCategoriesByIds,
    [activeCategoriesIds, serviceId],
    shallow
  );
