import { renderHook } from '@testing-library/react';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import {
  useGetCustomPaymentService,
  useWithdraw,
  useWithdrawHandlers
} from '@namespace/payments-sw';
import { PASSPORT_NOT_VERIFIED_FOR_WITHDRAWAL } from '../../constants';
import { useSellCrypto } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(),
  i18nActions: {
    SET_INITIAL_LANG_TRANSLATIONS: jest.fn()
  }
}));
jest.mock('@namespace/notifications');
jest.mock('@namespace/payments-sw');
jest.mock('@namespace/cms', () => ({
  useGeneralRoutes: () => ({
    withdrawResult: '/personal-office/balance/withdraw/result'
  })
}));
jest.mock('@namespace/router', () => ({
  useHistory: () => ({ replace: jest.fn() })
}));

jest.mock('@namespace/layout', () => ({
  WRAPPER_TYPES: {
    PRE_MATCH_ROUTES_WRAPPER: 'PRE_MATCH_ROUTES_WRAPPER'
  }
}));

describe('useSellCrypto', () => {
  const mockLanguage = 'en';
  const mockCustomNotification = jest.fn();
  const mockOnWithdraw = jest.fn();
  const mockHandleError = jest.fn();
  const mockSetResultData = jest.fn();

  const mockServices = {
    service1: {
      serviceId: 'test-sid',
      currencyCode: 'BTC',
      providerId: 'test-provider'
    }
  };

  beforeEach(() => {
    useI18n.mockReturnValue({ language: mockLanguage });
    useNotifications.mockReturnValue({
      customNotification: mockCustomNotification
    });
    useGetCustomPaymentService.mockReturnValue({ data: mockServices });
    useWithdraw.mockReturnValue({
      onWithdraw: mockOnWithdraw.mockResolvedValue({ data: {} }),
      setResultData: mockSetResultData,
      isFetching: false,
      resultData: null
    });
    useWithdrawHandlers.mockReturnValue({ handleError: mockHandleError });
  });

  it('should call onWithdraw with correct params', async () => {
    const { result } = renderHook(() => useSellCrypto({}));

    await result.current.sellCrypto({
      cryptoCurrency: 'BTC',
      providerId: 'test-provider',
      amount: 100
    });

    expect(mockOnWithdraw).toHaveBeenCalledWith(
      {
        amount: 100,
        serviceId: 'test-sid',
        currency: 'BTC',
        lang: 'en',
        isNodePayments: true,
        version: 'v2'
      },
      expect.any(Function),
      expect.any(Function)
    );
  });

  it('should show withdrawal limit notification when passport is not verified', () => {
    const { result } = renderHook(() => useSellCrypto({}));

    result.current.onError(PASSPORT_NOT_VERIFIED_FOR_WITHDRAWAL, {});

    expect(mockCustomNotification).toHaveBeenCalledWith({
      notificationType: 'withdrawalLimit',
      timeout: null
    });
  });

  it('should handle other non-passport related errors', () => {
    const testError = 'TEST_ERROR';
    const { result } = renderHook(() => useSellCrypto({}));

    result.current.onError(testError, {});

    expect(mockHandleError).toHaveBeenCalledWith(testError);
  });
});
