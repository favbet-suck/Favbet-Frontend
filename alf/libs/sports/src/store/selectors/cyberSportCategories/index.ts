import { ascend, chain, concat, pipe, prop, sort, uniq } from 'ramda';
import { shallow } from 'zustand/shallow';
import { MODE } from '../../../constants';
import { createSbSelector, useSportsbookSelector } from '../../store';
import type { Category, CategoryId } from '../../types';
import { getMixedCategory } from '../../utils';
import { selectCategories } from '../categories';
import { selectCategoriesIds } from '../categoriesIds';

export const selectCyberSportCategories = () =>
  createSbSelector(
    [
      selectCategories(MODE.PRE_MATCH),
      selectCategoriesIds(MODE.PRE_MATCH),
      selectCategories(MODE.IN_PLAY),
      selectCategoriesIds(MODE.IN_PLAY)
    ],
    (preMatchData, preMatchIds, liveData, liveIds) => {
      const filterMapCategories = (categoryId: CategoryId) => {
        const preMatchCategory = preMatchData[categoryId];
        const liveCategory = liveData[categoryId];

        const mixedCategory = getMixedCategory(preMatchCategory, liveCategory);

        return mixedCategory ? [mixedCategory] : [];
      };

      return pipe<
        [CategoryId[]],
        CategoryId[],
        CategoryId[],
        Category[],
        Category[]
      >(
        concat(preMatchIds),
        uniq,
        chain(filterMapCategories),
        sort(ascend(prop('categoryWeigh')))
      )(liveIds);
    }
  );

export const useCyberSportCategories = () =>
  useSportsbookSelector(selectCyberSportCategories, [], shallow);
