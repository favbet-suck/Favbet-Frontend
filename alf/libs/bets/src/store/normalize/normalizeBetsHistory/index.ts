import { CasinoBetBase, CasinoBetNormalized } from '../../types';

const formatStringToNumber = (strNum: string | number) => {
  const num = parseFloat(String(strNum));
  return !Number.isNaN(num) ? num : 0;
};

export const normalizeBetsHistory = (
  bets: CasinoBetBase[]
): CasinoBetNormalized[] =>
  bets.map((bet) => ({
    ...bet,
    betSum: bet.betSum ? formatStringToNumber(bet.betSum) : 0,
    wins: bet.wins?.map(formatStringToNumber),
    freeSpinWins: bet.freeSpinWins?.map(formatStringToNumber),
    jackpotWins: bet.jackpotWins?.map(formatStringToNumber),
    tournamentWins: bet.tournamentWins?.map(formatStringToNumber),
    refunds: bet.refunds?.map(formatStringToNumber),
    canceled: bet.canceled?.map(formatStringToNumber)
  }));
