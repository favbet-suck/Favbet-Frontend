import { useGamesStore } from '../../store';

export const useGetProvidersTotalGames = (feedName: string) => {
  return useGamesStore((store) => store.feeds?.[feedName]?.providersTotalGames);
};
