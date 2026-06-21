import { useGamesStore } from '../../store';

export const useGetIsWagerSlotGamesLoaded = () => {
  return useGamesStore(
    (store) => store.dynamicCategories?.wagerSlotGames?.isLoaded
  );
};
