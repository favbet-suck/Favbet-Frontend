import { useGamesStore } from '../../store';

export const useJackpotLevels = (jackpotIdentifier: string) => {
  return useGamesStore(
    (store) => store.providersJackpotsData[jackpotIdentifier]?.levels
  );
};
