import { act } from '@testing-library/react';
import { useGeneralRoutes } from '@namespace/cms';
import { asyncAttempt } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useNotifications } from '@namespace/notifications';
import { useGetCustomPaymentService } from '@namespace/payments-sw';
import { useNavigate } from '@namespace/router';
import { useBuyCrypto } from '.';

jest.mock('@namespace/cms');
jest.mock('@namespace/helpers');
jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(),
  i18nActions: {
    SET_INITIAL_LANG_TRANSLATIONS: jest.fn()
  }
}));
jest.mock('@namespace/i18n');
jest.mock('@namespace/notifications');
jest.mock('@namespace/payments-sw');
jest.mock('@namespace/router');

jest.mock('@namespace/games', () => ({
  bonusesActions: {
    FETCH_WAGER_BONUSES: jest.fn()
  }
}));

describe('useBuyCrypto', () => {
  const mockNavigate = jest.fn();
  const mockErrorNotification = jest.fn();
  const buyCryptoPayloadMock = {
    cryptoCurrency: 'BTC',
    fiatCurrency: 'USD',
    amount: 100,
    providerId: 'alchemypay'
  };
  let renderData;

  beforeEach(() => {
    renderData = {
      getHook: () => useBuyCrypto()
    };
    useGeneralRoutes.mockReturnValue({ depositResult: '/deposit/result' });
    useI18n.mockReturnValue({ t: jest.fn((msg) => msg), language: 'en' });
    useNotifications.mockReturnValue({
      errorNotification: mockErrorNotification
    });
    useGetCustomPaymentService.mockReturnValue({
      data: {
        10138: {
          serviceId: '10138',
          providerId: 'alchemypay',
          currencyCode: 'BTC'
        }
      }
    });
    useNavigate.mockReturnValue(mockNavigate);
    asyncAttempt.mockResolvedValue([null, { data: {} }]);
  });

  it('should initialize with isFetching as false', () => {
    const { result } = global.renderHookWithProps(renderData);
    const { isFetching } = result.current;
    const expected = false;
    expect(isFetching).toBe(expected);
  });

  it('should set isFetching to true during the buyCrypto process', async () => {
    const { result } = global.renderHookWithProps(renderData);
    const { isFetching, buyCrypto } = result.current;
    const expected = false;

    await act(async () => {
      buyCrypto(buyCryptoPayloadMock);
    });

    expect(isFetching).toBe(expected);
  });

  it('should navigate to depositResult on successful DEPOSIT action', async () => {
    const { result } = global.renderHookWithProps(renderData);
    const { buyCrypto } = result.current;
    const expected = '/deposit/result';

    await act(async () => {
      buyCrypto(buyCryptoPayloadMock);
    });

    expect(mockNavigate).toHaveBeenCalledWith(expected);
  });

  it('should display an error notification if DEPOSIT action fails', async () => {
    const errorCode = 'ERROR_CODE';
    asyncAttempt.mockResolvedValue([{ errorCode }]);
    const { result } = global.renderHookWithProps(renderData);
    const { buyCrypto } = result.current;

    await act(async () => {
      buyCrypto(buyCryptoPayloadMock);
    });

    expect(mockErrorNotification).toHaveBeenCalled();
  });
});
