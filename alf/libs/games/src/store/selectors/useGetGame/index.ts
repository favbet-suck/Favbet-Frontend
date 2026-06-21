import { useGamesStore } from '../../store';

export const useGetGame = (gameCode: string) => {
  return useGamesStore((store) => store.games.data[gameCode]);
};
