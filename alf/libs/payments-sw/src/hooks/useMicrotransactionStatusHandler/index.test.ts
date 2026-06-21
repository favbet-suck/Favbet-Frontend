import { act, renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useNotifications } from '@namespace/notifications';
import { MICROTRANSACTION_STATUS } from '../../constants/microtransactions';
import { useIsRedirectedAfterMicrotransaction } from '../useIsRedirectedAfterMicrotransaction';
import {
  TRANSACTION_STATUS,
  TRANSACTION_TYPES
} from '../useTransactionStatusHandler';
import { useMicrotransactionStatusHandler } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn()
}));

let mockSuccessNotification: jest.Mock;
let mockErrorNotification: jest.Mock;
let mockInfoNotification: jest.Mock;

jest.mock('@namespace/notifications', () => {
  mockSuccessNotification = jest.fn();
  mockErrorNotification = jest.fn();
  mockInfoNotification = jest.fn();
  return {
    useNotifications: jest.fn(() => ({
      successNotification: mockSuccessNotification,
      errorNotification: mockErrorNotification,
      infoNotification: mockInfoNotification
    })),
    notificationsActions: {
      removeNotification: jest.fn()
    }
  };
});

jest.mock('../useIsRedirectedAfterMicrotransaction', () => ({
  useIsRedirectedAfterMicrotransaction: jest.fn()
}));

describe('useMicrotransactionStatusHandler', () => {
  beforeEach(() => {
    jest.useFakeTimers();

    (useNotifications as jest.Mock).mockReturnValue({
      successNotification: mockSuccessNotification,
      errorNotification: mockErrorNotification,
      infoNotification: mockInfoNotification
    });
    (useIsRedirectedAfterMicrotransaction as jest.Mock).mockReturnValue({
      isRedirectedAfterMicrotransaction: false,
      microtransactionStatus: null
    });
    (useOtherSettings as jest.Mock).mockReturnValue({
      payments: {
        microtransactionNotifications: {
          enabled: true,
          pendingNotificationDelay: 5
        }
      }
    });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('microtransactionStatusHandler', () => {
    it('should show success notification for completed card_verify transaction', () => {
      const { result } = renderHook(() => useMicrotransactionStatusHandler());

      act(() => {
        result.current.microtransactionStatusHandler({
          data: {
            transaction_id: 1,
            type: TRANSACTION_TYPES.CARD_VERIFY,
            status: TRANSACTION_STATUS.COMPLETED,
            amount: '1',
            currency: 'USD'
          }
        });
      });

      expect(mockSuccessNotification).toHaveBeenCalledWith(
        'web.balance.verification.completion.success'
      );
    });

    it('should show error notification for canceled card_verify transaction', () => {
      const { result } = renderHook(() => useMicrotransactionStatusHandler());

      act(() => {
        result.current.microtransactionStatusHandler({
          data: {
            transaction_id: 1,
            type: TRANSACTION_TYPES.CARD_VERIFY,
            status: TRANSACTION_STATUS.CANCELED,
            amount: '1',
            currency: 'USD'
          }
        });
      });

      expect(mockErrorNotification).toHaveBeenCalledWith(
        'web.balance.verification.completion.failure'
      );
    });

    it('should not show pending notification immediately for pending card_verify transaction', () => {
      const { result } = renderHook(() => useMicrotransactionStatusHandler());

      act(() => {
        result.current.microtransactionStatusHandler({
          data: {
            transaction_id: 1,
            type: TRANSACTION_TYPES.CARD_VERIFY,
            status: TRANSACTION_STATUS.PENDING,
            amount: '1',
            currency: 'USD'
          }
        });
      });

      expect(mockInfoNotification).not.toHaveBeenCalled();
    });

    it('should show pending notification after delay for pending card_verify transaction', () => {
      const { result } = renderHook(() => useMicrotransactionStatusHandler());

      act(() => {
        result.current.microtransactionStatusHandler({
          data: {
            transaction_id: 1,
            type: TRANSACTION_TYPES.CARD_VERIFY,
            status: TRANSACTION_STATUS.PENDING,
            amount: '1',
            currency: 'USD'
          }
        });
      });

      act(() => {
        jest.advanceTimersByTime(5000);
      });

      expect(mockInfoNotification).toHaveBeenCalledWith(
        'web.balance.verification.completion.pending'
      );
    });

    it('should not call success notification for non-card_verify transactions', () => {
      const { result } = renderHook(() => useMicrotransactionStatusHandler());

      act(() => {
        result.current.microtransactionStatusHandler({
          data: {
            transaction_id: 1,
            type: TRANSACTION_TYPES.DEPOSIT,
            status: TRANSACTION_STATUS.COMPLETED,
            amount: '100',
            currency: 'USD'
          }
        });
      });

      expect(mockSuccessNotification).not.toHaveBeenCalled();
    });

    it('should not call error notification for non-card_verify transactions', () => {
      const { result } = renderHook(() => useMicrotransactionStatusHandler());

      act(() => {
        result.current.microtransactionStatusHandler({
          data: {
            transaction_id: 1,
            type: TRANSACTION_TYPES.DEPOSIT,
            status: TRANSACTION_STATUS.COMPLETED,
            amount: '100',
            currency: 'USD'
          }
        });
      });

      expect(mockErrorNotification).not.toHaveBeenCalled();
    });

    it('should not call info notification for non-card_verify transactions', () => {
      const { result } = renderHook(() => useMicrotransactionStatusHandler());

      act(() => {
        result.current.microtransactionStatusHandler({
          data: {
            transaction_id: 1,
            type: TRANSACTION_TYPES.DEPOSIT,
            status: TRANSACTION_STATUS.COMPLETED,
            amount: '100',
            currency: 'USD'
          }
        });
      });

      expect(mockInfoNotification).not.toHaveBeenCalled();
    });

    it('should not show notifications when disabled', () => {
      (useOtherSettings as jest.Mock).mockReturnValue({
        payments: {
          microtransactionNotifications: {
            enabled: false,
            pendingNotificationDelay: 5
          }
        }
      });

      const { result } = renderHook(() => useMicrotransactionStatusHandler());

      act(() => {
        result.current.microtransactionStatusHandler({
          data: {
            transaction_id: 1,
            type: TRANSACTION_TYPES.CARD_VERIFY,
            status: TRANSACTION_STATUS.COMPLETED,
            amount: '1',
            currency: 'USD'
          }
        });
      });

      expect(mockSuccessNotification).not.toHaveBeenCalled();
    });

    it('should not show pending notification when timer is cleared by completed status', () => {
      const { result } = renderHook(() => useMicrotransactionStatusHandler());

      act(() => {
        result.current.microtransactionStatusHandler({
          data: {
            transaction_id: 1,
            type: TRANSACTION_TYPES.CARD_VERIFY,
            status: TRANSACTION_STATUS.PENDING,
            amount: '1',
            currency: 'USD'
          }
        });
      });

      act(() => {
        jest.advanceTimersByTime(2000);
      });

      act(() => {
        result.current.microtransactionStatusHandler({
          data: {
            transaction_id: 1,
            type: TRANSACTION_TYPES.CARD_VERIFY,
            status: TRANSACTION_STATUS.COMPLETED,
            amount: '1',
            currency: 'USD'
          }
        });
      });

      act(() => {
        jest.advanceTimersByTime(5000);
      });

      expect(mockInfoNotification).not.toHaveBeenCalled();
    });

    it('should call success notification once when timer is cleared by completed status', () => {
      const { result } = renderHook(() => useMicrotransactionStatusHandler());

      act(() => {
        result.current.microtransactionStatusHandler({
          data: {
            transaction_id: 1,
            type: TRANSACTION_TYPES.CARD_VERIFY,
            status: TRANSACTION_STATUS.PENDING,
            amount: '1',
            currency: 'USD'
          }
        });
      });

      act(() => {
        jest.advanceTimersByTime(2000);
      });

      act(() => {
        result.current.microtransactionStatusHandler({
          data: {
            transaction_id: 1,
            type: TRANSACTION_TYPES.CARD_VERIFY,
            status: TRANSACTION_STATUS.COMPLETED,
            amount: '1',
            currency: 'USD'
          }
        });
      });

      act(() => {
        jest.advanceTimersByTime(5000);
      });

      expect(mockSuccessNotification).toHaveBeenCalledTimes(1);
    });

    it('should not show pending notification immediately when delay is disabled', () => {
      (useOtherSettings as jest.Mock).mockReturnValue({
        payments: {
          microtransactionNotifications: {
            enabled: false,
            pendingNotificationDelay: 5
          }
        }
      });

      const { result } = renderHook(() => useMicrotransactionStatusHandler());

      act(() => {
        result.current.microtransactionStatusHandler({
          data: {
            transaction_id: 1,
            type: TRANSACTION_TYPES.CARD_VERIFY,
            status: TRANSACTION_STATUS.PENDING,
            amount: '1',
            currency: 'USD'
          }
        });
      });

      expect(mockInfoNotification).not.toHaveBeenCalled();
    });

    it('should not show pending notification before custom delay expires', () => {
      (useOtherSettings as jest.Mock).mockReturnValue({
        payments: {
          microtransactionNotifications: {
            enabled: true,
            pendingNotificationDelay: 10
          }
        }
      });

      const { result } = renderHook(() => useMicrotransactionStatusHandler());

      act(() => {
        result.current.microtransactionStatusHandler({
          data: {
            transaction_id: 1,
            type: TRANSACTION_TYPES.CARD_VERIFY,
            status: TRANSACTION_STATUS.PENDING,
            amount: '1',
            currency: 'USD'
          }
        });
      });

      act(() => {
        jest.advanceTimersByTime(5000);
      });

      expect(mockInfoNotification).not.toHaveBeenCalled();
    });

    it('should show pending notification after custom delay expires', () => {
      (useOtherSettings as jest.Mock).mockReturnValue({
        payments: {
          microtransactionNotifications: {
            enabled: true,
            pendingNotificationDelay: 10
          }
        }
      });

      const { result } = renderHook(() => useMicrotransactionStatusHandler());

      act(() => {
        result.current.microtransactionStatusHandler({
          data: {
            transaction_id: 1,
            type: TRANSACTION_TYPES.CARD_VERIFY,
            status: TRANSACTION_STATUS.PENDING,
            amount: '1',
            currency: 'USD'
          }
        });
      });

      act(() => {
        jest.advanceTimersByTime(10000);
      });

      expect(mockInfoNotification).toHaveBeenCalledTimes(1);
    });
  });

  describe('redirect scenarios', () => {
    it('should show success notification on successful redirect', () => {
      (useIsRedirectedAfterMicrotransaction as jest.Mock).mockReturnValue({
        isRedirectedAfterMicrotransaction: true,
        microtransactionStatus: MICROTRANSACTION_STATUS.SUCCESS
      });

      renderHook(() => useMicrotransactionStatusHandler());

      expect(mockSuccessNotification).toHaveBeenCalledWith(
        'web.balance.verification.completion.success'
      );
    });

    it('should show error notification on failure redirect', () => {
      (useIsRedirectedAfterMicrotransaction as jest.Mock).mockReturnValue({
        isRedirectedAfterMicrotransaction: true,
        microtransactionStatus: MICROTRANSACTION_STATUS.UNSUCCESS
      });

      renderHook(() => useMicrotransactionStatusHandler());

      expect(mockErrorNotification).toHaveBeenCalledWith(
        'web.balance.verification.completion.failure'
      );
    });

    it('should not show pending notification immediately on pending redirect', () => {
      (useIsRedirectedAfterMicrotransaction as jest.Mock).mockReturnValue({
        isRedirectedAfterMicrotransaction: true,
        microtransactionStatus: MICROTRANSACTION_STATUS.PENDING
      });

      renderHook(() => useMicrotransactionStatusHandler());

      expect(mockInfoNotification).not.toHaveBeenCalled();
    });

    it('should show pending notification after delay on pending redirect', () => {
      (useIsRedirectedAfterMicrotransaction as jest.Mock).mockReturnValue({
        isRedirectedAfterMicrotransaction: true,
        microtransactionStatus: MICROTRANSACTION_STATUS.PENDING
      });

      renderHook(() => useMicrotransactionStatusHandler());

      act(() => {
        jest.advanceTimersByTime(5000);
      });

      expect(mockInfoNotification).toHaveBeenCalledWith(
        'web.balance.verification.completion.pending'
      );
    });

    it('should not call success notification when not redirected after microtransaction', () => {
      (useIsRedirectedAfterMicrotransaction as jest.Mock).mockReturnValue({
        isRedirectedAfterMicrotransaction: false,
        microtransactionStatus: MICROTRANSACTION_STATUS.SUCCESS
      });

      renderHook(() => useMicrotransactionStatusHandler());

      expect(mockSuccessNotification).not.toHaveBeenCalled();
    });

    it('should not call error notification when not redirected after microtransaction', () => {
      (useIsRedirectedAfterMicrotransaction as jest.Mock).mockReturnValue({
        isRedirectedAfterMicrotransaction: false,
        microtransactionStatus: MICROTRANSACTION_STATUS.SUCCESS
      });

      renderHook(() => useMicrotransactionStatusHandler());

      expect(mockErrorNotification).not.toHaveBeenCalled();
    });

    it('should not call info notification when not redirected after microtransaction', () => {
      (useIsRedirectedAfterMicrotransaction as jest.Mock).mockReturnValue({
        isRedirectedAfterMicrotransaction: false,
        microtransactionStatus: MICROTRANSACTION_STATUS.SUCCESS
      });

      renderHook(() => useMicrotransactionStatusHandler());

      expect(mockInfoNotification).not.toHaveBeenCalled();
    });
  });

  describe('timer cleanup', () => {
    it('should clear timer on unmount', () => {
      const { result, unmount } = renderHook(() =>
        useMicrotransactionStatusHandler()
      );

      act(() => {
        result.current.microtransactionStatusHandler({
          data: {
            transaction_id: 1,
            type: TRANSACTION_TYPES.CARD_VERIFY,
            status: TRANSACTION_STATUS.PENDING,
            amount: '1',
            currency: 'USD'
          }
        });
      });

      unmount();

      act(() => {
        jest.advanceTimersByTime(10000);
      });

      expect(mockInfoNotification).not.toHaveBeenCalled();
    });

    it('should handle multiple pending status updates by clearing previous timer', () => {
      const { result } = renderHook(() => useMicrotransactionStatusHandler());

      act(() => {
        result.current.microtransactionStatusHandler({
          data: {
            transaction_id: 1,
            type: TRANSACTION_TYPES.CARD_VERIFY,
            status: TRANSACTION_STATUS.PENDING,
            amount: '1',
            currency: 'USD'
          }
        });
      });

      act(() => {
        jest.advanceTimersByTime(2000);
      });

      act(() => {
        result.current.microtransactionStatusHandler({
          data: {
            transaction_id: 2,
            type: TRANSACTION_TYPES.CARD_VERIFY,
            status: TRANSACTION_STATUS.PENDING,
            amount: '1',
            currency: 'USD'
          }
        });
      });

      act(() => {
        jest.advanceTimersByTime(5000);
      });

      expect(mockInfoNotification).toHaveBeenCalledTimes(1);
    });
  });

  describe('config defaults', () => {
    it('should use default values when microtransactionNotifications is undefined', () => {
      (useOtherSettings as jest.Mock).mockReturnValue({
        payments: {}
      });

      const { result } = renderHook(() => useMicrotransactionStatusHandler());

      act(() => {
        result.current.microtransactionStatusHandler({
          data: {
            transaction_id: 1,
            type: TRANSACTION_TYPES.CARD_VERIFY,
            status: TRANSACTION_STATUS.COMPLETED,
            amount: '1',
            currency: 'USD'
          }
        });
      });

      expect(mockSuccessNotification).not.toHaveBeenCalled();
    });

    it('should use default values when payments is undefined', () => {
      (useOtherSettings as jest.Mock).mockReturnValue({});

      const { result } = renderHook(() => useMicrotransactionStatusHandler());

      act(() => {
        result.current.microtransactionStatusHandler({
          data: {
            transaction_id: 1,
            type: TRANSACTION_TYPES.CARD_VERIFY,
            status: TRANSACTION_STATUS.COMPLETED,
            amount: '1',
            currency: 'USD'
          }
        });
      });

      expect(mockSuccessNotification).not.toHaveBeenCalled();
    });

    it('should use default pendingNotificationDelay when not provided', () => {
      (useOtherSettings as jest.Mock).mockReturnValue({
        payments: {
          microtransactionNotifications: {
            enabled: true
          }
        }
      });

      const { result } = renderHook(() => useMicrotransactionStatusHandler());

      act(() => {
        result.current.microtransactionStatusHandler({
          data: {
            transaction_id: 1,
            type: TRANSACTION_TYPES.CARD_VERIFY,
            status: TRANSACTION_STATUS.PENDING,
            amount: '1',
            currency: 'USD'
          }
        });
      });

      act(() => {
        jest.advanceTimersByTime(5000);
      });

      expect(mockInfoNotification).toHaveBeenCalledTimes(1);
    });
  });
});
