import { renderHook, waitFor } from '@testing-library/react';
import { asyncAttempt } from '@namespace/helpers';
import { PAYMENT_TYPES } from '@namespace/payments-sw';
import { getOnRampAllowance } from '../../api';
import { useIsServiceAllowed } from './index';

jest.mock('@namespace/payments-sw', () => {
  let store = {
    isAllowed: false,
    isLoaded: false,
    loadedFor: null
  };
  const resetStore = () => {
    store = { isAllowed: false, isLoaded: false, loadedFor: null };
  };
  return {
    usePaymentsStore: jest.fn(() => store),
    STORE_PROPS: {
      IS_SERVICE_ALLOWED: 'IS_SERVICE_ALLOWED'
    },
    paymentsActions: {
      SET_IS_SERVICE_ALLOWED: jest.fn(({ isAllowed, loadedFor }) => {
        store.isAllowed = isAllowed;
        store.isLoaded = true;
        store.loadedFor = loadedFor;
      })
    },
    PAYMENT_TYPES: {
      BUY_CRYPTO: 'BUY_CRYPTO',
      SELL_CRYPTO: 'SELL_CRYPTO'
    },
    __storeReset__: resetStore
  };
});

jest.mock('@namespace/helpers', () => ({
  asyncAttempt: jest.fn().mockResolvedValue([
    null,
    [
      { isAllowed: true, providerId: 'moonpay' },
      { isAllowed: true, providerId: 'alchemypay' }
    ]
  ])
}));

jest.mock('../../api', () => ({
  getOnRampAllowance: jest.fn(),
  getOffRampAllowance: jest.fn()
}));

describe('useIsServiceAllowed', () => {
  beforeEach(() => {
    const { __storeReset__ } = require('@namespace/payments-sw');
    __storeReset__();
  });

  it('should set isLoading to true when checking permissions', () => {
    const { result } = renderHook(() =>
      useIsServiceAllowed(PAYMENT_TYPES.BUY_CRYPTO)
    );
    expect(result.current.isLoading).toEqual(true);
  });

  it('should call asyncAttempt with getOnRampAllowance for BUY_CRYPTO', async () => {
    renderHook(() => useIsServiceAllowed(PAYMENT_TYPES.BUY_CRYPTO));

    await waitFor(() => {
      expect(asyncAttempt).toHaveBeenCalledWith(getOnRampAllowance);
    });
  });

  it('should set isLoading to false after successful API call', async () => {
    const { result } = renderHook(() =>
      useIsServiceAllowed(PAYMENT_TYPES.BUY_CRYPTO)
    );

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
  });

  it('should set isServiceAllowed to true after successful API call', async () => {
    const { result } = renderHook(() =>
      useIsServiceAllowed(PAYMENT_TYPES.BUY_CRYPTO)
    );

    await waitFor(() => {
      expect(result.current.isServiceAllowed).toBe(true);
    });
  });

  it('should set isServiceAllowed to false when all items are not allowed', async () => {
    asyncAttempt.mockResolvedValueOnce([
      null,
      [
        { isAllowed: false, providerId: 'moonpay' },
        { isAllowed: false, providerId: 'alchemypay' }
      ]
    ]);
    const { result } = renderHook(() =>
      useIsServiceAllowed(PAYMENT_TYPES.BUY_CRYPTO)
    );

    await waitFor(() => {
      expect(result.current.isServiceAllowed).toBe(false);
    });
  });

  it('should set isServiceAllowed to true when at least one item is allowed', async () => {
    asyncAttempt.mockResolvedValueOnce([
      null,
      [
        { isAllowed: false, providerId: 'moonpay' },
        { isAllowed: true, providerId: 'alchemypay' }
      ]
    ]);
    const { result } = renderHook(() =>
      useIsServiceAllowed(PAYMENT_TYPES.BUY_CRYPTO)
    );

    await waitFor(() => {
      expect(result.current.isServiceAllowed).toBe(true);
    });
  });

  it('should set isServiceAllowed to false when there is a request error', async () => {
    asyncAttempt.mockResolvedValueOnce([{ error: 'Request failed' }, null]);
    const { result } = renderHook(() =>
      useIsServiceAllowed(PAYMENT_TYPES.BUY_CRYPTO)
    );

    await waitFor(() => {
      expect(result.current.isServiceAllowed).toBe(false);
    });
  });
});
