import { WIN_AMOUNT_CALC_TYPE } from '@namespace/bets/src/constants';
import calcWinAmount from './index';

describe('calcWinAmount', () => {
  it('should return undefined for not valid calType', () => {
    const result = calcWinAmount({});
    expect(result).toBe(undefined);
  });

  it('should return betSumOut for full calType', () => {
    const betSumOut = 10;
    const result = calcWinAmount(
      { bet_sum_out: betSumOut },
      WIN_AMOUNT_CALC_TYPE.FULL
    );
    expect(result).toEqual(betSumOut);
  });

  it('should return difference between betSumOut and betSumIn for clean calType', () => {
    const betSumOut = 10;
    const betSumIn = 8;
    const result = calcWinAmount(
      { bet_sum_out: betSumOut, bet_sum_in: betSumIn },
      WIN_AMOUNT_CALC_TYPE.CLEAN
    );
    expect(result).toEqual(betSumOut - betSumIn);
  });
});
