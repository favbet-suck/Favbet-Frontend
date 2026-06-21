import { useGamesStore } from '../../store';

export const useJackpotGames = (jackpotIdentifier: string) => {
  return useGamesStore(
    (store) => store.providersJackpotsData[jackpotIdentifier]?.gamesIds
  );
};
