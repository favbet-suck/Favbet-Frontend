import { accountingBonusesCountResponse } from '../accountingBonusesCountResponse';
import { collectBonusCountersRequests } from '.';

const accountingBonusesPromiseResult = [1, 2, 3];

jest.mock('../accountingBonusesCountResponse', () => ({
  accountingBonusesCountResponse: jest.fn(() => Promise.resolve([1, 2, 3]))
}));

const mockJackpotsBonusesPromiseResult = 4;
const mockBonusSystemPromiseResult = 5;

jest.mock('../../../bonusesCount', () => ({
  getJackpotsBonusesCount: jest.fn(() => Promise.resolve(4))
}));

jest.mock('../../../getBsBonusesCount', () => ({
  getBsBonusesCount: jest.fn(() => Promise.resolve(5))
}));

describe('libs/user/src/actions/fetchBonusCounters/utils/collectBonusCountersRequests', () => {
  it('should return valid data', () => {
    const types = [
      { value: 'ACCOUNTING_BONUS_TYPES', types: ['All'] },
      'JackpotWins',
      'BonusSystem'
    ];

    collectBonusCountersRequests(types);

    expect(accountingBonusesCountResponse).toHaveBeenNthCalledWith(1, {
      types: ['All']
    });
  });

  it('should call "accountingBonusesCountResponse"', async () => {
    const types = [
      { value: 'ACCOUNTING_BONUS_TYPES', types: ['All'] },
      'JackpotWins',
      'BonusSystem'
    ];

    const result = collectBonusCountersRequests(types);
    const expected = [
      accountingBonusesPromiseResult,
      mockJackpotsBonusesPromiseResult,
      mockBonusSystemPromiseResult
    ];

    await expect(Promise.all(result)).resolves.toEqual(expected);
  });
});
