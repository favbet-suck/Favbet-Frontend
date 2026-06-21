import { post } from '@namespace/helpers';
import { updateExpDate } from './index';

jest.mock('@namespace/helpers', () => ({
  post: jest.fn().mockImplementation(() => Promise.resolve({}))
}));

describe('pankeeper/api/updateExpDate', () => {
  it('updateExpDate', async () => {
    const url = '/pankeeper/frontend_api/update_exp_date/';
    const userId = 1368059;
    const ssid = 'ssid';
    const accountingId = 'accountingId';
    const cardHash = 'cardHash';
    const expMonth = '03';
    const expYear = '2027';
    const requestParams = {
      user_id: String(userId),
      accounting_id: accountingId,
      ssid,
      card_hash: cardHash,
      exp_month: String(expMonth),
      exp_year: String(expYear)
    };
    await updateExpDate({
      userId,
      accountingId,
      cardHash,
      ssid,
      expMonth,
      expYear
    });
    expect(post).toHaveBeenCalledWith(url, requestParams);
  });
});
