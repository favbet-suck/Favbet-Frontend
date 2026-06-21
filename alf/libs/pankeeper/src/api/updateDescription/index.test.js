import { post } from '@namespace/helpers';
import { updateDescription } from './index';

jest.mock('@namespace/helpers', () => ({
  post: jest.fn().mockImplementation(() => Promise.resolve({}))
}));

describe('pankeeper/api/updateDescription', () => {
  it('updateDescription', async () => {
    const url = '/pankeeper/frontend_api/update_description/';
    const userId = 1368059;
    const ssid = 'ssid';
    const accountingId = 'accountingId';
    const description = '';
    const cardHash = 'cardHash';
    const requestParams = {
      user_id: String(userId),
      accounting_id: accountingId,
      ssid,
      card_hash: cardHash,
      description
    };
    await updateDescription({
      userId,
      accountingId,
      ssid,
      description,
      cardHash
    });
    expect(post).toHaveBeenCalledWith(url, requestParams);
  });
});
