import { pickBy } from 'lodash-es';
import { useGamesStore } from '../../store';

export const useUnsortedGamesByProvider = (providerId: string) => {
  return useGamesStore((store) =>
    pickBy(store.games.data, (game) => game.providerId === providerId)
  );
};
