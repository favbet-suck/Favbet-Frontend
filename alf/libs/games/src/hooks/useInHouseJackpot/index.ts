import { useGetInHouseJackpotWinnersGamesLaunchIds } from '../../jackpotsStore';
import { useLoadInHouseJackpotWinnersInfo } from '../useLoadInHouseJackpotWinnersInfo';
import { useSubscribeToInHouseJackpot } from '../useSubscribeToInHouseJackpot';

export const useInHouseJackpot = (
  showInhouseJackpot: boolean | undefined,
  config?: {
    disableJackpotsUpdate?: boolean;
    disableJackpotsWins?: boolean;
  }
) => {
  useSubscribeToInHouseJackpot(!!showInhouseJackpot, config);
  const winnersGamesLaunchIds = useGetInHouseJackpotWinnersGamesLaunchIds();

  useLoadInHouseJackpotWinnersInfo(winnersGamesLaunchIds);
};
