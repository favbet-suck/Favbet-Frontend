import { sampleSize } from 'lodash-es';
import { INormalizedGame } from '../../types';

export const sampleGames = (
  games: INormalizedGame[],
  count: number
): INormalizedGame[] => {
  if (!games.length) {
    return [];
  }
  return sampleSize(games, Math.min(count, games.length)).map((game) => ({
    ...game,
    hasDemoSupport: false
  }));
};

export const getSpinButtonActionType = (
  selectedGame: INormalizedGame | null,
  isDarkModeEnabled: boolean
) => {
  if (selectedGame) {
    return isDarkModeEnabled ? 'color4' : 'color1';
  }
  return 'color2';
};
export const getSpinButtonIntent = (
  selectedGame: INormalizedGame | null,
  isDarkModeEnabled: boolean
) => {
  if (selectedGame) {
    return isDarkModeEnabled ? 'secondary' : 'tertiary';
  }
  return 'primary';
};
