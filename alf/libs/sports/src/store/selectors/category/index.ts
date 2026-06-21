import { path } from 'ramda';
import { useSportsbookStore } from '../../store';
import type {
  Category,
  CategoryId,
  MaybeCategory,
  ServiceId
} from '../../types';

export const selectCategoryById = (
  categoryId: CategoryId,
  serviceId: ServiceId
) => path<Category>(['categories', serviceId, 'data', categoryId]);

const emptyObj = {};

export const useCategory = (
  categoryId: CategoryId,
  serviceId: ServiceId
): MaybeCategory =>
  useSportsbookStore(selectCategoryById(categoryId, serviceId)) ?? emptyObj;
