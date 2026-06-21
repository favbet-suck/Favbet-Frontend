import { useGamesStore } from '../../store';

export const useGetIsRecentlyPlayedLoaded = (entityName: string) => {
  return useGamesStore((store) => store.recentlyPlayed[entityName]?.isLoaded);
};
