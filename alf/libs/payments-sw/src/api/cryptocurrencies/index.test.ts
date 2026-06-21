import { formatAsUriParameters, getAsJson } from '@namespace/helpers';
import { getDepositCryptoAddress, getWithdrawalWalletList } from './index';

jest.mock('@namespace/helpers', () => ({
  getAsJson: jest
    .fn()
    .mockImplementation(() => Promise.resolve({ response: {} })),
  formatAsUriParameters: jest
    .fn()
    .mockImplementation((obj) =>
      Object.keys(obj).reduce((acc, key) => `${acc}&${key}=testKey`, '')
    )
}));

const getAsJsonMock = jest.mocked(getAsJson);
const formatAsUriParametersMock = jest.mocked(formatAsUriParameters);

describe('payments-sw/api/cryptocurrencies', () => {
  it('getWithdrawalWalletList', async () => {
    const queryParams = {
      cryptoCurrency: 'BTC'
    };
    const url = `/accounting/api/v2/payment-info/coins-paid/withdrawal-crypto-address-history?${formatAsUriParametersMock(
      queryParams
    )}`;
    const config = {
      prefix: 'coins-paid',
      version: 'v2'
    };
    await getWithdrawalWalletList(config, queryParams);

    expect(getAsJsonMock).toHaveBeenCalledWith(url);
  });
  it('getDepositCryptoAddress', async () => {
    const userId = 111;
    const serviceId = 10134;
    const queryParams = {
      cryptoCurrency: 'BTC',
      fiatCurrency: 'EUR'
    };
    const params = {
      userId,
      serviceId,
      ...queryParams
    };
    const url = `/accounting/api/v1/users/${userId}/payments/${serviceId}/deposit_address?${formatAsUriParametersMock(
      queryParams
    )}`;
    await getDepositCryptoAddress(params);

    expect(getAsJsonMock).toHaveBeenCalledWith(url);
  });
});
