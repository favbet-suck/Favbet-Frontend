import { WIN_AMOUNT_CALC_TYPE } from '@namespace/bets/src/constants';

const calcWinAmount = (bet, calcType) => {
  const { bet_sum_out: betSumOut, bet_sum_in: betSumIn } = bet;

  if (calcType === WIN_AMOUNT_CALC_TYPE.CLEAN) {
    return betSumOut - betSumIn;
  }
  if (calcType === WIN_AMOUNT_CALC_TYPE.FULL) {
    return betSumOut;
  }

  return undefined;
};

export default calcWinAmount;
