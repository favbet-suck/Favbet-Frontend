import { useFormContext } from 'react-hook-form';
import {
  PAYMENT_TYPES,
  useGetCustomPaymentService
} from '@namespace/payments-sw';
import { useRampSelectedCurrency } from './index';

jest.mock('react-hook-form');
jest.mock('@namespace/payments-sw');
jest.mock('@namespace/i18n', () => ({
  i18nActions: {
    SET_INITIAL_LANG_TRANSLATIONS: jest.fn()
  }
}));
jest.mock('@namespace/layout');

describe('useRampSelectedCurrency', () => {
  const mockWatch = jest.fn();
  const mockSetValue = jest.fn();

  const mockFiatCurrencies = [
    { currency: 'USD' },
    { currency: 'EUR' },
    { currency: 'GBP' }
  ];

  const mockCryptoCurrencies = [
    { currencyCode: 'BTC' },
    { currencyCode: 'ETH' },
    { currencyCode: 'LTC' }
  ];

  let renderData;

  beforeEach(() => {
    renderData = {
      getHook: (isCrypto) => useRampSelectedCurrency(isCrypto)
    };

    useFormContext.mockReturnValue({
      watch: mockWatch,
      setValue: mockSetValue
    });

    useGetCustomPaymentService.mockReturnValue({
      fiat: mockFiatCurrencies,
      crypto: mockCryptoCurrencies
    });

    mockWatch.mockReturnValue(null);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('for fiat currency (isCrypto = false)', () => {
    it('should call useGetCustomPaymentService with BUY_CRYPTO payment type', () => {
      global.renderHookWithProps({
        ...renderData,
        getHook: () => useRampSelectedCurrency(false)
      });

      expect(useGetCustomPaymentService).toHaveBeenCalledWith(
        PAYMENT_TYPES.BUY_CRYPTO
      );
    });

    it('should set default fiat currency when no currency is selected', () => {
      mockWatch.mockReturnValue(null);

      global.renderHookWithProps({
        ...renderData,
        getHook: () => useRampSelectedCurrency(false)
      });

      expect(mockSetValue).toHaveBeenCalledWith('fiatCurrency', 'USD');
    });
  });

  describe('for crypto currency (isCrypto = true)', () => {
    it('should call useGetCustomPaymentService with SELL_CRYPTO payment type', () => {
      global.renderHookWithProps({
        ...renderData,
        getHook: () => useRampSelectedCurrency({ isCrypto: true })
      });

      expect(useGetCustomPaymentService).toHaveBeenCalledWith(
        PAYMENT_TYPES.SELL_CRYPTO
      );
    });

    it('should set default crypto currency when no currency is selected', () => {
      mockWatch.mockReturnValue(null);

      global.renderHookWithProps({
        ...renderData,
        getHook: () => useRampSelectedCurrency({ isCrypto: true })
      });

      expect(mockSetValue).toHaveBeenCalledWith('cryptoCurrency', 'BTC');
    });
  });
});
