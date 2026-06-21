import { createSelector } from 'reselect';
import { SECTION_TYPES } from '../../../constants';
import { IGamesCategory } from '../../../types';
import { getGames } from '../../../utils';
import { useGamesSelector } from '../../store';
import { GamesStorageType } from '../../types';

export const selectCategories = (categories: IGamesCategory[]) =>
  createSelector(
    (state: GamesStorageType) => state.games.data ?? {},
    (gamesData) =>
      categories
        .map(
          ({
            id,
            title,
            games: categoryGames,
            instantGames: instaGames,
            logo,
            logoActive,
            total
          }) => {
            return {
              type: SECTION_TYPES.CATEGORY_GENERAL,
              id,
              title,
              logo,
              total,
              logoActive,
              categoryGames: getGames(categoryGames, gamesData),
              instaGames: getGames(instaGames, gamesData)
            };
          }
        )
        .filter(({ categoryGames }) => categoryGames.length > 0)
  );

export const useGetPreparedCategories = (categories: IGamesCategory[]) => {
  return useGamesSelector(selectCategories, [categories]);
};
