import { post } from '@namespace/helpers';
import { deletePan } from './index';

jest.mock('@namespace/helpers', () => ({
  post: jest.fn().mockImplementation(() => Promise.resolve({}))
}));

describe('pankeeper/api/deletePan', () => {
  it('deletePan', async () => {
    const url = '/pankeeper/frontend_api/delete_pan/';
    const userId = 1368059;
    const cardHash = 'cardHash';
    const ssid = 'ssid';
    const accountingId = 'accountingId';
    const requestParams = {
      user_id: String(userId),
      accounting_id: accountingId,
      ssid,
      card_hash: cardHash
    };
    await deletePan({ userId, accountingId, ssid, cardHash });
    expect(post).toHaveBeenCalledWith(url, requestParams);
  });
});
