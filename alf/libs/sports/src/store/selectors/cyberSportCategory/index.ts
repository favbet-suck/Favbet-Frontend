import { MODE } from '../../../constants';
import { createSbSelector, useSportsbookSelector } from '../../store';
import { CategoryId } from '../../types';
import { getMixedCategory } from '../../utils';
import { selectCategoryById } from '../category';

export const selectCyberSportCategory = (categoryId: CategoryId) =>
  createSbSelector(
    [
      selectCategoryById(categoryId, MODE.PRE_MATCH),
      selectCategoryById(categoryId, MODE.IN_PLAY)
    ],
    getMixedCategory
  );

export const useCyberSportCategory = (categoryId: CategoryId) =>
  useSportsbookSelector(selectCyberSportCategory, [categoryId]);
