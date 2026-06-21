import { useGamesStore } from '../../store';

export const useIsCmsPragmaticLiveDataLoaded = () => {
  return useGamesStore(
    (store) => store.gamesLiveInfo.isCmsPragmaticLiveDataLoaded
  );
};
