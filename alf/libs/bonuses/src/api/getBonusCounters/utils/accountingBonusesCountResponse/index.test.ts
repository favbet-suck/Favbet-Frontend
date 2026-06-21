import { getAccountingBonusesCount } from '../../../bonusesCount';
import { accountingBonusesCountResponse } from './index';

jest.mock('../../../bonusesCount', () => ({
  getAccountingBonusesCount: jest.fn(() => Promise.resolve())
}));

describe('libs/user/src/actions/fetchBonusCounters/utils/accountingBonusesCountResponse', () => {
  it('should return data for successful request', async () => {
    (getAccountingBonusesCount as jest.Mock).mockImplementationOnce(() =>
      Promise.resolve({
        randomType1: 1,
        randomType2: 2
      })
    );

    const data = {
      types: ['randomType1', 'randomType2'],
      userId: 1
    };
    const result = await accountingBonusesCountResponse(data);
    const expected = [1, 2];

    expect(result).toStrictEqual(expected);
  });

  it('should return data for failed request', async () => {
    (getAccountingBonusesCount as jest.Mock).mockImplementationOnce(() =>
      Promise.reject(new Error())
    );

    const data = {
      types: ['randomType1', 'randomType2'],
      userId: 1
    };
    const result = await accountingBonusesCountResponse(data);
    const expected: number[] = [];

    expect(result).toStrictEqual(expected);
  });
});
