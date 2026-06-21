import { isEmpty } from 'lodash-es';
import { shallow } from 'zustand/shallow';
import { useGamesStore } from '../../store';
import { selectCategories } from '../helpers';

export const useCategories = (feedName: string) => {
  return useGamesStore((store) => {
    const categories = store.feeds[feedName]?.categories;
    return isEmpty(categories) ? [] : selectCategories(categories);
  }, shallow);
};
