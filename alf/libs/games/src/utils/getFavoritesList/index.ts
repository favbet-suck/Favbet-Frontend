import { filter } from 'ramda';

export const getFavoritesList = (
  favorites: string[] = [],
  gameCodes: string[] = [],
  isFavorite: boolean = true
): string[] =>
  isFavorite
    ? [...gameCodes, ...favorites]
    : filter((code: string) => !gameCodes.includes(code), favorites);
