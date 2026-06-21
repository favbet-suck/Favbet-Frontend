import { act, renderHook } from '@testing-library/react';
import { asyncAttempt } from '@namespace/helpers';
import { useNotifications } from '@namespace/notifications';
import { useUserStore } from '@namespace/user/src/store';
import { useGetMoneyboxBalance } from '../useGetMoneyboxBalance';
import { useMoneyboxBalance } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn().mockReturnValue({
    t: (key: string) => key
  })
}));

jest.mock('../../store', () => ({
  usePaymentsStore: jest
    .fn()
    .mockReturnValue([{ balance: '100.0', currency: 'UAH' }]),
  STORE_PROPS: {
    MONEYBOX_BALANCE: 'MONEYBOX_BALANCE'
  },
  paymentsActions: {
    GET_MONEYBOX_BALANCE: jest.fn()
  }
}));

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn()
}));

jest.mock('../useGetMoneyboxBalance', () => ({
  useGetMoneyboxBalance: jest.fn().mockReturnValue({
    getMoneyboxBalance: jest.fn()
  })
}));

jest.mock('@namespace/helpers', () => ({
  asyncAttempt: jest.fn(),
  getSessionStorageValue: jest.fn().mockReturnValue(null),
  setSessionStorageValue: jest.fn(),
  removeSessionStorageItem: jest.fn(),
  SESSION_STORAGE_KEYS: {
    TRANSLATION_KEYS_SHOW: 'TRANSLATION_KEYS_SHOW'
  },
  COLOR_SCHEME_DARK: 'dark',

  ...jest.requireActual('@namespace/helpers/src/types/invertObjectSafely')
}));

jest.mock('@namespace/common', () => ({
  useGetCurrencySymbol: jest.fn(() => (value: string) => value)
}));

jest.mock('@namespace/common', () => ({
  useGetCurrencySymbol: jest.fn(() => (value: string) => value)
}));

describe('useMoneyboxBalance', () => {
  const getMoneyboxBalanceMock = jest.fn();
  const errorNotificationMock = jest.fn();
  const successNotificationMock = jest.fn();

  beforeEach(() => {
    (useGetMoneyboxBalance as jest.Mock).mockReturnValue({
      getMoneyboxBalance: getMoneyboxBalanceMock
    });
    (useNotifications as jest.Mock).mockReturnValue({
      errorNotification: errorNotificationMock,
      successNotification: successNotificationMock
    });
    useUserStore.setState({ activeWallet: { currency: 'UAH' } });
  });

  it('should return the correct balance', () => {
    const expected = '100.00 UAH';
    const { result } = renderHook(() => useMoneyboxBalance());
    expect(result.current.balance).toBe(expected);
  });

  it('should call getMoneyboxBalance on mount', () => {
    renderHook(() => useMoneyboxBalance());
    expect(getMoneyboxBalanceMock).toHaveBeenCalled();
  });

  it('should update balance', async () => {
    (asyncAttempt as jest.Mock).mockResolvedValue([null, {}]);
    const { result } = renderHook(() => useMoneyboxBalance());

    await act(async () => {
      await result.current.updateBalance({ amount: '50' }, true);
    });
    expect(getMoneyboxBalanceMock).toHaveBeenCalledTimes(2);
  });

  it('should show success notification on top-up', async () => {
    (asyncAttempt as jest.Mock).mockResolvedValue([null, {}]);
    const { result } = renderHook(() => useMoneyboxBalance());

    await act(async () => {
      await result.current.updateBalance({ amount: '50' }, true);
    });
    expect(successNotificationMock).toHaveBeenCalled();
  });

  it('should show error notification on failure', async () => {
    (asyncAttempt as jest.Mock).mockResolvedValue([
      { errorCode: 'fin_engine_12' },
      null
    ]);
    const { result } = renderHook(() => useMoneyboxBalance());

    await act(async () => {
      await result.current.updateBalance({ amount: '50' }, false);
    });

    expect(errorNotificationMock).toHaveBeenCalledWith(
      'web.balance.moneybox.completion.failure.insufficient_funds'
    );
  });

  it('should show generic error notification on unknown error code', async () => {
    (asyncAttempt as jest.Mock).mockResolvedValue([
      { errorCode: 'unknown_error' },
      null
    ]);
    const { result } = renderHook(() => useMoneyboxBalance());

    await act(async () => {
      await result.current.updateBalance({ amount: '50' }, false);
    });

    expect(errorNotificationMock).toHaveBeenCalledWith(
      'web.balance.moneybox.completion.failure.generic_error'
    );
  });
});
