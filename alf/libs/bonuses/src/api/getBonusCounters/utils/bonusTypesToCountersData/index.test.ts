import { bonusTypesToCountersData } from '.';

describe('libs/user/src/actions/fetchBonusCounters/utils/bonustTypesToCountersData', () => {
  it('should return valid data for nested types', () => {
    const bonusTypes = [
      { types: ['RiskFree', 'RealMoney'], value: 'ACCOUNTING_BONUS_TYPES' },
      'BonusSystem',
      'JackpotWins'
    ];
    const data = [[1, 2], 3, 4];
    const result = bonusTypesToCountersData(bonusTypes, data);
    const expected = {
      bonusCount: 2,
      riskFreeCount: 1,
      bonusSystemCount: 3,
      jackpotWinsCount: 4
    };

    expect(result).toStrictEqual(expected);
  });

  it('should return valid data for flat types', () => {
    const bonusTypes = ['BonusSystem', 'JackpotWins'];
    const data = [3, 4];
    const result = bonusTypesToCountersData(bonusTypes, data);
    const expected = {
      bonusSystemCount: 3,
      jackpotWinsCount: 4
    };

    expect(result).toStrictEqual(expected);
  });
});
