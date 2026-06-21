import { useJackpot } from '../../store';

export const useGetGameJackpot = (jackpotIdentifier: string) => {
  const jackpot = useJackpot(jackpotIdentifier);

  if (!jackpotIdentifier || !jackpot) {
    return null;
  }
  // zero lvl - the biggest one
  const jackpotBiggestLevelWinAmount = jackpot.levels?.[0]?.currentWin;

  return jackpotBiggestLevelWinAmount
    ? Number(jackpotBiggestLevelWinAmount)
    : null;
};
