import { useGamesStore } from '../../store';

export const useJackpotTotal = (jackpotIdentifier: string) => {
  return useGamesStore(
    (store) => store.providersJackpotsData[jackpotIdentifier]?.total
  );
};
