import { act, renderHook } from '@testing-library/react';
import { useNotifications } from '@namespace/notifications';
import { formatErrorMessage } from '@namespace/payments-sw';
import { useWithdrawHandlers } from './index';

jest.mock('@namespace/notifications', () => ({
  useNotifications: jest.fn(),
  NOTIFICATION_TYPES: {
    WITHDRAWAL_LIMIT: 'WITHDRAWAL_LIMIT',
    TRANSACTION_RESULT: 'TRANSACTION_RESULT'
  }
}));

jest.mock('@namespace/payments-sw', () => ({
  formatErrorMessage: jest.fn()
}));

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn().mockReturnValue({
    payments: {
      transactionNotifications: {
        notificationDuration: 5
      }
    }
  })
}));

describe('useWithdrawHandlers', () => {
  const mockErrorNotification = jest.fn();
  const mockCustomNotification = jest.fn();

  beforeEach(() => {
    (useNotifications as jest.Mock).mockReturnValue({
      errorNotification: mockErrorNotification,
      customNotification: mockCustomNotification
    });
    (formatErrorMessage as jest.Mock).mockReset();
  });

  it('shows pending info notification on success', () => {
    const { result } = renderHook(() => useWithdrawHandlers());

    act(() => {
      result.current.onSuccess();
    });

    expect(mockCustomNotification).toHaveBeenCalledWith({
      notificationProps: {
        status: 'pending',
        type: 'WITHDRAWAL'
      },
      notificationType: 'TRANSACTION_RESULT',
      timeout: 5000
    });
  });

  it('calls formatErrorMessage with errorCode on error', () => {
    (formatErrorMessage as jest.Mock).mockReturnValue('formatted-message');
    const { result } = renderHook(() => useWithdrawHandlers());

    const errorCode = 'ERROR_CODE';
    act(() => {
      result.current.onError(errorCode);
    });

    expect(formatErrorMessage).toHaveBeenCalledWith(errorCode);
  });

  it('calls errorNotification with formatted message on error', () => {
    const formatted = 'formatted-message';
    (formatErrorMessage as jest.Mock).mockReturnValue(formatted);
    const { result } = renderHook(() => useWithdrawHandlers());

    act(() => {
      result.current.onError('ERROR_CODE');
    });

    expect(mockErrorNotification).toHaveBeenCalledWith(formatted);
  });

  it('does not call customNotification for non-passport errors', () => {
    (formatErrorMessage as jest.Mock).mockReturnValue('formatted-message');
    const { result } = renderHook(() => useWithdrawHandlers());

    act(() => {
      result.current.onError('ERROR_CODE');
    });

    expect(mockCustomNotification).not.toHaveBeenCalled();
  });

  it('calls withdrawalLimit custom notification for passport not verified error', () => {
    const { result } = renderHook(() => useWithdrawHandlers());

    act(() => {
      result.current.onError('accounting_error_148');
    });

    expect(mockCustomNotification).toHaveBeenCalledWith(
      expect.objectContaining({
        notificationType: 'WITHDRAWAL_LIMIT',
        timeout: null
      })
    );
  });

  it('does not call errorNotification for passport not verified error', () => {
    const { result } = renderHook(() => useWithdrawHandlers());

    act(() => {
      result.current.onError('accounting_error_148');
    });

    expect(mockErrorNotification).not.toHaveBeenCalled();
  });
});
