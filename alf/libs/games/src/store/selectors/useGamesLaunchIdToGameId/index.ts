import { useGamesStore } from '../../store';

export const useGamesLaunchIdToGameId = () => {
  return useGamesStore((store) => store.games.launchIdToGameId);
};
