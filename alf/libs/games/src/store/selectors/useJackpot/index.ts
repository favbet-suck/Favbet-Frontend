import { useGamesStore } from '../../store';

export const useJackpot = (jackpotIdentifier: string) => {
  return useGamesStore(
    (store) => store.providersJackpotsData[jackpotIdentifier]
  );
};
