import { pathOr } from 'ramda';
import type { DeepProp } from '@namespace/ts';
import { useSportsbookStore } from '../../store';
import type { Favorites, SportsBook } from '../../types';

type FavoriteName = keyof Favorites;

export const selectFavoritesByName = (favoriteName: FavoriteName) =>
  pathOr([], ['favorites', favoriteName]);

export const useFavorites = (
  favoriteName: FavoriteName
): DeepProp<SportsBook, ['favorites', FavoriteName]> =>
  useSportsbookStore(selectFavoritesByName(favoriteName));
