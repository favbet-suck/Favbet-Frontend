import { createSummedCounters } from '.';

describe('libs/user/src/actions/fetchBonusCounters/utils/createSummedCounters', () => {
  it('should return valid data', () => {
    const counters = {
      riskFreeCount: 1,
      bonusCount: 2,
      freeSpinCount: 3,
      jackpotWinsCount: 4,
      bonusSystemCount: 5,
      allTypesBonusesCount: 4
    };
    const types = [
      'RiskFree',
      'RealMoney',
      'FreeSpin',
      'JackpotWins',
      'BonusSystem',
      'AllTypesBonuses'
    ];
    const result = createSummedCounters(counters, types);
    const expected = {
      riskFreeCount: 1,
      bonusCount: 7,
      freeSpinCount: 3,
      jackpotWinsCount: 4,
      bonusSystemCount: 5,
      accountingAndOtherBonusesCount: 9,
      allTypesBonusesAndJackpotsCount: 8, // sum of jackpotWinsCount and allTypesBonusesCount
      allTypesBonusesCount: 4
    };

    expect(result).toStrictEqual(expected);
  });

  it('should return invalid data', () => {
    const counters = {
      riskFreeCount: 0,
      bonusCount: 2,
      freeSpinCount: 3,
      jackpotWinsCount: 4,
      bonusSystemCount: 5
    };
    const types = [
      'RiskFree',
      'RealMoney',
      'FreeSpin',
      'JackpotWins',
      'BonusSystem'
    ];
    const result = createSummedCounters(counters, types);
    const expected = {
      riskFreeCount: 1,
      bonusCount: 7,
      freeSpinCount: 3,
      jackpotWinsCount: 4,
      bonusSystemCount: 5,
      accountingAndOtherBonusesCount: 9
    };

    expect(result).not.toStrictEqual(expected);
  });
});
