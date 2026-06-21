import { useGamesStore } from '../../store';

export const useRecentlyPlayedSuggesterGamesIds = (entityName: string) => {
  return useGamesStore((store) => store.recentlyPlayed[entityName]?.ids);
};
