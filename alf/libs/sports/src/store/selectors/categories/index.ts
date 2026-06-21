import { pathOr } from 'ramda';
import { useSportsbookStore } from '../../store';
import type { Category, CategoryId, ServiceId } from '../../types';

export const selectCategories = (serviceId: ServiceId) =>
  pathOr<Record<CategoryId, Category>>({}, ['categories', serviceId, 'data']);

export const useCategories = (
  serviceId: ServiceId
): Record<CategoryId, Category> =>
  useSportsbookStore(selectCategories(serviceId));
