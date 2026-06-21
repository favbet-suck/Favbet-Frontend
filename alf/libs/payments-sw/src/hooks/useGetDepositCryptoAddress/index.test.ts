import { act, renderHook } from '@testing-library/react';
import { getDepositCryptoAddress } from '../../api/cryptocurrencies';
import { useGetDepositCryptoAddress } from './index';

jest.mock('../../api/cryptocurrencies', () => ({
  getDepositCryptoAddress: jest.fn().mockReturnValue(Promise.resolve('address'))
}));

jest.mock('@namespace/payments-sw', () => ({
  usePaymentsStore: jest.fn().mockReturnValue('10134'),
  STORE_PROPS: {},
  PAYMENT_TYPES: {}
}));

jest.mock('@namespace/user', () => ({}));

describe('useTokens', () => {
  it('onLoadTokens should provide list of user cards', async () => {
    renderHook(() => useGetDepositCryptoAddress('BTC', 'EUR'));

    expect(getDepositCryptoAddress).toHaveBeenCalledTimes(1);

    await act(() => Promise.resolve());
  });
});
