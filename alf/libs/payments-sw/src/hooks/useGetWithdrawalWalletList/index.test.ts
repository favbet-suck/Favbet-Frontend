import { act, renderHook } from '@testing-library/react';
import { getWithdrawalWalletList } from '../../api/cryptocurrencies';
import { useGetWithdrawalWalletList } from './index';

jest.mock('../../api/cryptocurrencies', () => ({
  getWithdrawalWalletList: jest
    .fn()
    .mockImplementation(() => Promise.resolve([]))
}));

jest.mock('../../utils', () => ({
  getKeyByServiceId: jest.fn().mockImplementation(() => 'COINSPAID')
}));

jest.mock('../../store', () => ({
  usePaymentsStore: jest.fn().mockReturnValue('10237'),
  STORE_PROPS: {}
}));

describe('useGetWithdrawalWalletList', () => {
  it('should call getWithdrawalWalletList', async () => {
    renderHook(() => useGetWithdrawalWalletList('BTC'));
    expect(getWithdrawalWalletList).toHaveBeenCalled();

    await act(() => Promise.resolve());
  });

  it('should log error to console', async () => {
    (getWithdrawalWalletList as jest.Mock).mockImplementation(() => {
      // eslint-disable-next-line no-throw-literal
      throw { errorCode: 1 };
    });
    const error = jest.spyOn(console, 'error');

    renderHook(() => useGetWithdrawalWalletList('BTC'));

    expect(error).toHaveBeenCalledTimes(1);

    await act(() => Promise.resolve());
  });
});
