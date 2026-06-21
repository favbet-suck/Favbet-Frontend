import { isEmpty } from 'lodash-es';
import { shallow } from 'zustand/shallow';
import { getGames } from '../../../utils';
import { useGamesStore } from '../../store';

export const useGetFeedCategoryGames = (
  categoryId: string,
  feedName: string
) => {
  return useGamesStore((store) => {
    const categoryGames = store.feeds[feedName]?.categories?.data?.[categoryId];
    if (isEmpty(categoryGames)) {
      return [];
    }
    return getGames(categoryGames.games, store.games.data);
  }, shallow);
};
