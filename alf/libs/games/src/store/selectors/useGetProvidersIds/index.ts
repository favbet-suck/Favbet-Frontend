import { useGamesStore } from '../../store';

export const useGetProvidersIds = (feedName: string) => {
  return useGamesStore((store) => store.feeds?.[feedName]?.providersIds);
};
