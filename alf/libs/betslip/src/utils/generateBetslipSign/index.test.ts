import { generateBetslipSign } from './index';

const betData = {
  coef: 2.47,
  bet_type: 1,
  currency: 'USD',
  possibleWin: 24.7,
  outcomeIds: [1, 2, 3],
  sum: 10,
  unvalidatedBetAmount: 10,
  type: 1,
  typeChanges: 2
};

describe('generateBetslipSign', () => {
  it('should return the correct encoded SHA256 hash for given outcomeIds and bet', () => {
    const outcomeIds = [3, 2, 1];
    const amount = 100;

    const bet = {
      ...betData,
      outcomeIds,
      bet: amount,
      unvalidatedBetAmount: amount
    };

    const result = generateBetslipSign(bet);

    expect(result).toBe(
      '182707878b859386e7d58bb8b8e9f93acc2bea9bc41d4f15296cf3dd3e43f284'
    );
  });

  it('should handle an empty outcomeIds array correctly', () => {
    const outcomeIds: number[] = [];
    const amount = 50;

    const bet = {
      ...betData,
      outcomeIds,
      bet: amount,
      unvalidatedBetAmount: amount
    };

    const result = generateBetslipSign(bet);

    expect(result).toBe(
      '65c981b56f67c3e6bd9f339313f4938c9489ca602ebb59a7487489a4683a784b'
    );
  });

  it('should handle single outcomeId correctly with result hash', () => {
    const outcomeIds = [10];
    const amount = 21.25;

    const bet = {
      ...betData,
      outcomeIds,
      bet: amount,
      unvalidatedBetAmount: amount
    };

    const result = generateBetslipSign(bet);

    expect(result).toBe(
      '146f1d0e316d5b56d1f804252d46f44c92b94e47ed6e3363ba01909cb2fb4752'
    );
  });
});
