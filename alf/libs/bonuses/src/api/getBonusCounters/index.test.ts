import { collectBonusCountersRequests } from './utils/collectBonusCountersRequests';
import getBonusCounters from '.';

jest.mock('./utils/collectBonusCountersRequests', () => ({
  collectBonusCountersRequests: jest.fn()
}));

describe('bonuses/src/api/getBonusCounters', () => {
  it('should return valid data for passed "bonusTypes"', async () => {
    (collectBonusCountersRequests as jest.Mock).mockImplementationOnce(() => [
      Promise.resolve([1, 2, 3]),
      Promise.resolve(4),
      Promise.resolve(5)
    ]);

    const bonusTypes = [
      'RiskFree',
      'RealMoney',
      'FreeSpin',
      'JackpotWins',
      'BonusSystem'
    ];

    const result = await getBonusCounters({ bonusTypes });

    const expected = {
      riskFreeCount: 1,
      bonusCount: 7,
      freeSpinCount: 3,
      jackpotWinsCount: 4,
      bonusSystemCount: 5,
      accountingAndOtherBonusesCount: 9
    };

    expect(result).toStrictEqual(expected);
  });

  it('should return invalid data for passed "bonusTypes"', async () => {
    (collectBonusCountersRequests as jest.Mock).mockImplementationOnce(() => [
      Promise.resolve([0, 2, 3]),
      Promise.resolve(4),
      Promise.resolve(5)
    ]);

    const bonusTypes = [
      'RiskFree',
      'RealMoney',
      'FreeSpin',
      'JackpotWins',
      'BonusSystem'
    ];

    const result = await getBonusCounters({ bonusTypes });

    const expected = {
      riskFreeCount: 0,
      bonusCount: 7,
      freeSpinCount: 3,
      jackpotWinsCount: 4,
      bonusSystemCount: 5,
      accountingAndOtherBonusesCount: 9
    };

    expect(result).toStrictEqual(expected);
  });
});
