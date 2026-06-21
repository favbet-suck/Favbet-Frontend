import { postAsUriParameters } from '@namespace/helpers';
import { getCashdesks } from './index';

jest.mock('@namespace/helpers', () => ({
  postAsUriParameters: jest
    .fn()
    .mockImplementation(() => Promise.resolve({ response: {} }))
}));

const postAsUriParametersMock = jest.mocked(postAsUriParameters);

describe('payments-sw/api/getCashdesks', () => {
  it('getCashdesks', () => {
    const url = '/accounting/api/get_cash_desk';
    const payload = {
      walletHash: 'wallet_hash',
      cityId: '11',
      amount: '10',
      language: ''
    };
    const props = {
      wallet_hash: 'wallet_hash',
      lang: '',
      city_id: '11',
      amount: '10'
    };
    getCashdesks(payload);

    expect(postAsUriParametersMock).toHaveBeenCalledWith(url, props);
  });
});
