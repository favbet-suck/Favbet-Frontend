import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useSearchParams } from '@namespace/router';
import { PAYMENT_TYPES } from '../../constants';
import { usePaymentsStore } from '../../store';
import { useIsRedirectedAfterMicrotransaction } from './index';

jest.mock('../../store', () => ({
  usePaymentsStore: jest.fn(),
  STORE_PROPS: { ACTIVE_PAYMENT_TYPE: 'ACTIVE_PAYMENT_TYPE' }
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

jest.mock('@namespace/router', () => ({
  useSearchParams: jest.fn()
}));

describe('useIsRedirectedAfterMicrotransaction', () => {
  it('should return true if the conditions for a successful microtransaction redirect are met', () => {
    const status = 'success';

    (usePaymentsStore as unknown as jest.Mock).mockReturnValue(
      PAYMENT_TYPES.WITHDRAW
    );
    (useSearchParams as jest.Mock).mockReturnValue({
      microtransaction_status: status
    });
    (useOtherSettings as jest.Mock).mockReturnValue({
      payments: { isMicrotransactionsEnabled: true }
    });

    const { result } = renderHook(() => useIsRedirectedAfterMicrotransaction());

    expect(result.current).toEqual({
      isRedirectedAfterMicrotransaction: true,
      microtransactionStatus: status
    });
  });

  it('should return false if microtransactions are not enabled', () => {
    (usePaymentsStore as unknown as jest.Mock).mockReturnValue(
      PAYMENT_TYPES.WITHDRAW
    );
    (useSearchParams as jest.Mock).mockReturnValue({
      microtransaction_status: undefined
    });
    (useOtherSettings as jest.Mock).mockReturnValue({
      payments: { isMicrotransactionsEnabled: false }
    });

    const { result } = renderHook(() => useIsRedirectedAfterMicrotransaction());

    expect(result.current).toEqual({
      isRedirectedAfterMicrotransaction: false,
      microtransactionStatus: undefined
    });
  });

  it('should return false if microtransaction status is not success', () => {
    const status = 'failed';

    (usePaymentsStore as unknown as jest.Mock).mockReturnValue(
      PAYMENT_TYPES.WITHDRAW
    );
    (useSearchParams as jest.Mock).mockReturnValue({
      microtransaction_status: status
    });
    (useOtherSettings as jest.Mock).mockReturnValue({
      payments: { isMicrotransactionsEnabled: true }
    });

    const { result } = renderHook(() => useIsRedirectedAfterMicrotransaction());

    expect(result.current).toEqual({
      isRedirectedAfterMicrotransaction: true,
      microtransactionStatus: status
    });
  });
});
