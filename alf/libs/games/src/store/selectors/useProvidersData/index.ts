import { useGamesStore } from '../../store';

export const useProvidersData = () => {
  return useGamesStore((store) => store.providers.data);
};
