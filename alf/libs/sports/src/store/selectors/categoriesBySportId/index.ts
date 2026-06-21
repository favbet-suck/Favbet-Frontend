import { filter, pathOr, pipe, props } from 'ramda';
import { shallow } from 'zustand/shallow';
import { createSbSelector, useSportsbookSelector } from '../../store';
import type { Category, CategoryId, ServiceId, SportId } from '../../types';

export const selectCategoriesBySportId = (
  sportId: SportId,
  serviceId: ServiceId
) =>
  createSbSelector(
    [
      pathOr([], ['categoriesIdsBySportId', sportId, serviceId]),
      pathOr({}, ['categories', serviceId, 'data'])
    ],
    pipe<[CategoryId[], Record<CategoryId, Category>], Category[], Category[]>(
      props,
      filter(Boolean)
    )
  );

export const useCategoriesBySportId = (
  sportId: SportId,
  serviceId: ServiceId
) =>
  useSportsbookSelector(
    selectCategoriesBySportId,
    [sportId, serviceId],
    shallow
  );
