import { useGamesStore } from '../../store';

export const useSingleGameData = (gameId: string) => {
  return useGamesStore((store) => store.games.data[gameId]);
};
