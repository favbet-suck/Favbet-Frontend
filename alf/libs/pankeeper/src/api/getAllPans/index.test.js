import { post } from '@namespace/helpers';
import { getAllPans } from './index';

jest.mock('@namespace/helpers', () => ({
  post: jest.fn().mockImplementation(() => Promise.resolve({}))
}));

describe('pankeeper/api/getAllPans', () => {
  it('getAllPans', async () => {
    const url = '/pankeeper/frontend_api/get_all_pans/';
    const userId = 1368059;
    const ssid = 'ssid';
    const accountingId = 'accountingId';
    const requestParams = {
      user_id: String(userId),
      accounting_id: accountingId,
      ssid
    };
    await getAllPans({ userId, accountingId, ssid });
    expect(post).toHaveBeenCalledWith(url, requestParams);
  });
});
