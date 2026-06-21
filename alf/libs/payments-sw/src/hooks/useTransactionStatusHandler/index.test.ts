import { renderHook } from '@testing-library/react';
import { useOtherSettings } from '@namespace/cms';
import { useStatuses } from '@namespace/user/src/store';
import { useTransactionStatusHandler } from './index';

jest.mock('@namespace/cms', () => ({
  useOtherSettings: jest.fn(),
  useGeneralRoutes: jest.fn().mockReturnValue({
    profilePage: '/profile'
  })
}));

jest.mock('../useLogDepositAnalytics', () => ({
  useLogDepositAnalytics: jest.fn().mockReturnValue(jest.fn())
}));

let mockSearch: string;
jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(() => ({
    t: jest.fn((key) => key)
  })),
  useLocation: jest.fn(() => ({
    search: mockSearch
  }))
}));

let mockErrorNotification: jest.Mock;
let mockSuccessNotification: jest.Mock;
let mockCustomNotification: jest.Mock;
let mockRemoveNotification: jest.Mock;
let mockNotifications: Array<{
  notificationType: string;
  message: string;
  isShown: boolean;
  timeout: number;
}> = [];

jest.mock('@namespace/notifications', () => {
  mockErrorNotification = jest.fn();
  mockSuccessNotification = jest.fn();
  mockCustomNotification = jest.fn();
  mockRemoveNotification = jest.fn();
  return {
    useNotifications: jest.fn(() => ({
      errorNotification: mockErrorNotification,
      successNotification: mockSuccessNotification,
      customNotification: mockCustomNotification
    })),
    useNotificationsStore: jest.fn((key: string) => {
      if (key === 'notifications') {
        return mockNotifications;
      }
      return [];
    }),
    notificationsActions: {
      removeNotification: mockRemoveNotification
    },
    NOTIFICATION_TYPES: {
      TRANSACTION_RESULT: 'TRANSACTION_RESULT'
    }
  };
});

jest.mock('@namespace/user/src/store', () => ({
  useStatuses: jest.fn().mockReturnValue({ isNotVerified: false }),
  userActions: {
    INCREMENT_COUNT_OF_SUCCESSFUL_DEPOSITS: jest.fn()
  }
}));

const mockDepositSuccessHandler = jest.fn();
const mockUseDepositSuccessHandler = jest.fn(() => mockDepositSuccessHandler);

jest.mock('@namespace/themes', () => ({
  useHookFromPartnerConfig: jest.fn(() => mockUseDepositSuccessHandler),
  HOOK_NAMES: {
    USE_DEPOSIT_SUCCESS_HANDLER: 'USE_DEPOSIT_SUCCESS_HANDLER'
  }
}));

let mockNavigate: jest.Mock;
jest.mock('@namespace/router', () => {
  mockNavigate = jest.fn();
  return {
    useNavigate: jest.fn().mockReturnValue(mockNavigate)
  };
});

describe('useTransactionStatusHandler', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.clearAllTimers();
    jest.useFakeTimers();
    mockSearch = '';
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('when notification type is default', () => {
    beforeEach(() => {
      (useOtherSettings as jest.Mock).mockReturnValue({
        payments: {
          transactionNotifications: {
            enabled: true,
            type: 'default'
          }
        },
        registration: {
          navigateBalanceOnCompletion: false
        }
      });
    });

    it('should return defaultTransactionStatusHandler when type is default', () => {
      const { result } = renderHook(() => useTransactionStatusHandler());

      expect(typeof result.current.transactionStatusHandler).toBe('function');
    });

    it('should show success notification for completed deposit', () => {
      const { result } = renderHook(() => useTransactionStatusHandler());

      result.current.transactionStatusHandler({
        data: {
          transaction_id: 1,
          type: 'DEPOSIT',
          status: 'completed',
          amount: '100',
          currency: 'USD'
        }
      });

      expect(mockSuccessNotification).toHaveBeenCalledWith(
        'web.toasters.deposit_credited'
      );
      expect(mockDepositSuccessHandler).toHaveBeenCalledWith({
        transaction_id: 1,
        type: 'DEPOSIT',
        status: 'completed',
        amount: '100',
        currency: 'USD'
      });
    });

    it('should show error notification for canceled deposit', () => {
      const { result } = renderHook(() => useTransactionStatusHandler());

      result.current.transactionStatusHandler({
        data: {
          transaction_id: 1,
          type: 'DEPOSIT',
          status: 'canceled',
          amount: '100',
          currency: 'USD'
        }
      });

      expect(mockErrorNotification).toHaveBeenCalledWith(
        'web.toasters.deposit_rejected'
      );
    });

    it('should show success notification for completed withdrawal', () => {
      const { result } = renderHook(() => useTransactionStatusHandler());

      result.current.transactionStatusHandler({
        data: {
          transaction_id: 1,
          type: 'WITHDRAWAL',
          status: 'completed',
          amount: '100',
          currency: 'USD'
        }
      });

      expect(mockSuccessNotification).toHaveBeenCalledWith(
        'web.toasters.withdrawal_released'
      );
    });

    it('should show error notification for canceled withdrawal', () => {
      const { result } = renderHook(() => useTransactionStatusHandler());

      result.current.transactionStatusHandler({
        data: {
          transaction_id: 1,
          type: 'WITHDRAWAL',
          status: 'canceled',
          amount: '100',
          currency: 'USD'
        }
      });

      expect(mockErrorNotification).toHaveBeenCalledWith(
        'web.toasters.withdrawal_rejected'
      );
    });
  });

  describe('when notification type is custom', () => {
    beforeEach(() => {
      (useOtherSettings as jest.Mock).mockReturnValue({
        payments: {
          transactionNotifications: {
            enabled: true,
            type: 'custom',
            notificationDuration: 5,
            pendingNotificationDelay: 3
          }
        }
      });
    });

    it('should return customTransactionStatusHandler when type is custom', () => {
      const { result } = renderHook(() => useTransactionStatusHandler());

      expect(typeof result.current.transactionStatusHandler).toBe('function');
    });

    it('should show custom notification for any transaction status', () => {
      const { result } = renderHook(() => useTransactionStatusHandler());

      result.current.transactionStatusHandler({
        data: {
          transaction_id: 1,
          type: 'DEPOSIT',
          status: 'completed',
          amount: '100',
          currency: 'USD'
        }
      });

      expect(mockCustomNotification).toHaveBeenCalledWith({
        notificationType: 'TRANSACTION_RESULT',
        timeout: 5000,
        notificationProps: {
          status: 'completed',
          isInProfile: false,
          type: 'DEPOSIT'
        }
      });
    });

    it('should show custom notification immediately for non-pending deposit result', () => {
      mockSearch = '?depositResult=completed';

      renderHook(() => useTransactionStatusHandler());

      expect(mockCustomNotification).toHaveBeenCalledWith({
        notificationType: 'TRANSACTION_RESULT',
        timeout: 5000,
        notificationProps: {
          status: 'completed',
          isInProfile: false
        }
      });
    });

    it('should show custom notification with delay for pending deposit result', () => {
      mockSearch = '?depositResult=pending';

      renderHook(() => useTransactionStatusHandler());

      expect(mockCustomNotification).not.toHaveBeenCalled();
    });

    it('should show custom notification after delay for pending deposit result', () => {
      mockSearch = '?depositResult=pending';

      renderHook(() => useTransactionStatusHandler());

      jest.advanceTimersByTime(3000);

      expect(mockCustomNotification).toHaveBeenCalledWith({
        notificationType: 'TRANSACTION_RESULT',
        timeout: 5000,
        notificationProps: {
          status: 'pending',
          isInProfile: false
        }
      });
    });

    it('should remove existing notification when isTransactionResultNotificationActive is true', () => {
      mockNotifications = [
        {
          notificationType: 'TRANSACTION_RESULT',
          message: 'existing notification',
          isShown: true,
          timeout: 5000
        }
      ];

      const { result } = renderHook(() => useTransactionStatusHandler());

      result.current.transactionStatusHandler({
        data: {
          transaction_id: 1,
          type: 'DEPOSIT',
          status: 'completed',
          amount: '100',
          currency: 'USD'
        }
      });

      expect(mockRemoveNotification).toHaveBeenCalledWith('TRANSACTION_RESULT');
    });

    it('should not remove notification when isTransactionResultNotificationActive is false', () => {
      mockNotifications = [];

      const { result } = renderHook(() => useTransactionStatusHandler());

      result.current.transactionStatusHandler({
        data: {
          transaction_id: 1,
          type: 'DEPOSIT',
          status: 'completed',
          amount: '100',
          currency: 'USD'
        }
      });

      expect(mockRemoveNotification).not.toHaveBeenCalled();
    });

    it('should not remove notification when there are other notification types but no DEPOSIT_RESULT', () => {
      mockNotifications = [
        {
          notificationType: 'OTHER_TYPE',
          message: 'other notification',
          isShown: true,
          timeout: 5000
        }
      ];

      const { result } = renderHook(() => useTransactionStatusHandler());

      result.current.transactionStatusHandler({
        data: {
          transaction_id: 1,
          type: 'DEPOSIT',
          status: 'completed',
          amount: '100',
          currency: 'USD'
        }
      });

      expect(mockRemoveNotification).not.toHaveBeenCalled();
    });

    it('should not show notification when disabled', () => {
      (useOtherSettings as jest.Mock).mockReturnValue({
        payments: {
          transactionNotifications: {
            enabled: false,
            type: 'custom'
          }
        }
      });

      mockSearch = '?depositResult=completed';

      renderHook(() => useTransactionStatusHandler());

      expect(mockCustomNotification).not.toHaveBeenCalled();
    });

    it('should not show notification when no deposit result in URL', () => {
      mockSearch = '';

      renderHook(() => useTransactionStatusHandler());

      expect(mockCustomNotification).not.toHaveBeenCalled();
    });

    it('should redirect to profile page if status is completed, navigateBalanceOnCompletion is true and user is not verified', () => {
      mockSearch = '?depositResult=completed';

      (useStatuses as jest.Mock).mockReturnValue({ isNotVerified: true });
      (useOtherSettings as jest.Mock).mockReturnValue({
        payments: {
          transactionNotifications: {
            enabled: true,
            type: 'default'
          }
        },
        registration: {
          navigateBalanceOnCompletion: true
        }
      });

      renderHook(() => useTransactionStatusHandler());

      expect(mockNavigate).toHaveBeenCalledWith('/profile');
    });

    it('should redirect to profile page if status is pending, navigateBalanceOnCompletion is true and user is not verified', () => {
      mockSearch = '?depositResult=pending';

      (useStatuses as jest.Mock).mockReturnValue({ isNotVerified: true });
      (useOtherSettings as jest.Mock).mockReturnValue({
        payments: {
          transactionNotifications: {
            enabled: true,
            type: 'default'
          }
        },
        registration: {
          navigateBalanceOnCompletion: true
        }
      });

      renderHook(() => useTransactionStatusHandler());

      expect(mockNavigate).toHaveBeenCalledWith('/profile');
    });

    it('should not redirect to profile page if status is canceled, navigateBalanceOnCompletion is true and user is not verified', () => {
      mockSearch = '?depositResult=cancelled';

      (useStatuses as jest.Mock).mockReturnValue({ isNotVerified: true });
      (useOtherSettings as jest.Mock).mockReturnValue({
        payments: {
          transactionNotifications: {
            enabled: true,
            type: 'default'
          }
        },
        registration: {
          navigateBalanceOnCompletion: true
        }
      });

      renderHook(() => useTransactionStatusHandler());

      expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('should not redirect to profile page if status is completed, navigateBalanceOnCompletion is true and user is verified', () => {
      mockSearch = '?depositResult=completed';

      (useStatuses as jest.Mock).mockReturnValue({ isNotVerified: false });
      (useOtherSettings as jest.Mock).mockReturnValue({
        payments: {
          transactionNotifications: {
            enabled: true,
            type: 'default'
          }
        },
        registration: {
          navigateBalanceOnCompletion: true
        }
      });

      renderHook(() => useTransactionStatusHandler());

      expect(mockNavigate).not.toHaveBeenCalled();
    });
  });

  describe('when payments config is empty', () => {
    beforeEach(() => {
      (useOtherSettings as jest.Mock).mockReturnValue({
        payments: {}
      });
    });

    it('should return defaultTransactionStatusHandler when transactionNotifications is empty', () => {
      const { result } = renderHook(() => useTransactionStatusHandler());

      expect(typeof result.current.transactionStatusHandler).toBe('function');
    });
  });
});
