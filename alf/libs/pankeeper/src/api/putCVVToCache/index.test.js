import { post } from '@namespace/helpers';
import { putCVVToCache } from './index';

jest.mock('@namespace/helpers', () => ({
  post: jest.fn().mockImplementation(() => Promise.resolve({}))
}));

describe('pankeeper/api/putCVVToCache', () => {
  it('putCVVToCache', async () => {
    const url = '/pankeeper/frontend_api/put_cvv_to_cache/';
    const userId = 1368059;
    const ssid = 'ssid';
    const cvv = 'cvv';
    const cardHash = 'cardHash';
    const accountingId = 'accountingId';
    const requestParams = {
      user_id: String(userId),
      accounting_id: accountingId,
      ssid,
      card_hash: cardHash,
      cvv
    };
    await putCVVToCache({ cardHash, userId, accountingId, cvv, ssid });
    expect(post).toHaveBeenCalledWith(url, requestParams);
  });
});
