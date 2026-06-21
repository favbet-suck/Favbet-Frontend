import { postAsUriParameters } from '@namespace/helpers';
import { getCities } from './index';

jest.mock('@namespace/helpers', () => ({
  postAsUriParameters: jest
    .fn()
    .mockImplementation(() => Promise.resolve({ response: {} }))
}));

describe('payments-sw/api/getCities', () => {
  it('getCities', () => {
    const url = '/accounting/api/get_city_list';
    const payload = {
      wallet_hash: 'wallet_hash',
      cashdesk: -5,
      lang: ''
    };
    const props = {
      walletHash: 'wallet_hash',
      cashdesk: -5,
      language: ''
    };
    getCities(props);
    expect(postAsUriParameters).toHaveBeenCalledWith(url, payload);
  });
});
