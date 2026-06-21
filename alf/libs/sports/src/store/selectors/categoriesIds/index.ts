import { pathOr } from 'ramda';
import { useSportsbookStore } from '../../store';
import type { CategoryId, ServiceId } from '../../types';

export const selectCategoriesIds = (serviceId: ServiceId) =>
  pathOr<CategoryId[]>([], ['categories', serviceId, 'ids']);

export const useCategoriesIds = (serviceId: ServiceId) =>
  useSportsbookStore(selectCategoriesIds(serviceId));
