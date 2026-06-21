import sha256 from 'crypto-js/sha256';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';

const SECRET_KEY = import.meta.env.BET_SLIP_SIGN_SECRET_KEY;

interface Bet {
  coef: number;
  currency: string;
  outcomeIds: number[];
  possibleWin: number;
  bet: number;
  unvalidatedBetAmount: number;
  type: number;
  typeChanges: number;
}

export const generateBetslipSign = ({
  outcomeIds,
  bet,
  unvalidatedBetAmount
}: Bet) => {
  const sortedOutcomeIdsString = outcomeIds.sort().join('');
  const sign = sha256(
    `${sortedOutcomeIdsString}${parseInt(String(unvalidatedBetAmount), 10)}${SECRET_KEY}`
  ).toString();

  logAction(LOG_ACTIONS.PROTECTION_BET_GENERATE_SIGN, {
    message: 'Generated protection bet sign',
    amountFromInput: unvalidatedBetAmount,
    amountFromBetslipState: bet,
    sign
  });

  return sign;
};
