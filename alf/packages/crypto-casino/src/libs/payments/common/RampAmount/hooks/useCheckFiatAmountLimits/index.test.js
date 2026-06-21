import { useFormContext } from 'react-hook-form';
import { act } from '@testing-library/react';
import { useI18n } from '@namespace/i18n';
import { usePaymentsStore } from '@namespace/payments-sw/src/store';
import { useLoadCurrencyQuotes } from '../useLoadCurrencyQuotes';
import { useCheckFiatAmountLimits } from './index';

jest.mock('react-hook-form');
jest.mock('@namespace/i18n');
jest.mock('@namespace/layout');
jest.mock('../useLoadCurrencyQuotes');
jest.mock('@namespace/i18n', () => ({
  useI18n: jest.fn(),
  i18nActions: {
    SET_INITIAL_LANG_TRANSLATIONS: jest.fn()
  }
}));

describe('useCheckFiatAmountLimits', () => {
  const mockWatch = jest.fn();
  const mockGetQuotes = jest.fn();
  const mockT = jest.fn((key, params) => `${key}_${params?.join('_') || ''}`);
  const mockLimits = {
    rates: [
      { minFiatAmount: '10', maxFiatAmount: '1000', isInLimits: true },
      { minFiatAmount: '20', maxFiatAmount: '2000', isInLimits: true }
    ]
  };

  let renderData;

  beforeEach(() => {
    renderData = {
      getHook: () =>
        useCheckFiatAmountLimits('fiatCurrency', 'cryptoCurrency', 'fiatAmount')
    };

    useFormContext.mockReturnValue({ watch: mockWatch });
    useI18n.mockReturnValue({ t: mockT });
    usePaymentsStore.setState({ cryptoLimits: mockLimits });
    useLoadCurrencyQuotes.mockReturnValue({
      getQuotes: mockGetQuotes,
      isLoading: false
    });

    mockWatch.mockImplementation((fieldName) => {
      if (fieldName === 'fiatCurrency') {
        return 'USD';
      }
      if (fieldName === 'cryptoCurrency') {
        return 'BTC';
      }
      if (fieldName === 'fiatAmount') {
        return '100';
      }
      return null;
    });

    jest.clearAllMocks();
  });

  it('should initialize with empty fiatLimitsError', () => {
    const { result } = global.renderHookWithProps(renderData);
    const { fiatLimitsError } = result.current;
    expect(fiatLimitsError).toBe('');
  });

  it('should return setFiatAmount function', () => {
    const { result } = global.renderHookWithProps(renderData);
    const { setFiatAmount } = result.current;
    expect(typeof setFiatAmount).toBe('function');
  });

  it('should show min amount error when fiat amount is below limit', async () => {
    const { result } = global.renderHookWithProps(renderData);
    const { setFiatAmount } = result.current;

    await act(async () => {
      setFiatAmount('5');
    });

    const { fiatLimitsError } = result.current;
    expect(fiatLimitsError).toBe('web.deposit.form.minAmount_10_USD');
  });

  it('should show max amount error when fiat amount is above limit', async () => {
    const { result } = global.renderHookWithProps(renderData);
    const { setFiatAmount } = result.current;

    await act(async () => {
      setFiatAmount('3000');
    });

    const { fiatLimitsError } = result.current;
    expect(fiatLimitsError).toBe('web.deposit.form.maxAmount_2000_USD');
  });

  it('should not show error when fiat amount is within limits', async () => {
    const { result } = global.renderHookWithProps(renderData);
    const { setFiatAmount } = result.current;

    await act(async () => {
      setFiatAmount('100');
    });

    const { fiatLimitsError } = result.current;
    expect(fiatLimitsError).toBe('');
  });

  it('should handle comma as decimal separator', async () => {
    const { result } = global.renderHookWithProps(renderData);
    const { setFiatAmount } = result.current;

    await act(async () => {
      setFiatAmount('5,5');
    });

    const { fiatLimitsError } = result.current;
    expect(fiatLimitsError).toBe('web.deposit.form.minAmount_10_USD');
  });

  it('should call getQuotes when valid conditions are met', async () => {
    const { result } = global.renderHookWithProps(renderData);
    const { setFiatAmount } = result.current;

    await act(async () => {
      setFiatAmount('100');
    });

    expect(mockGetQuotes).toHaveBeenCalledWith({
      fiatCurrency: 'USD',
      cryptoCurrency: 'BTC',
      amount: '100'
    });
  });

  it('should not call getQuotes when fiat currency is missing', async () => {
    mockWatch.mockImplementation((fieldName) => {
      if (fieldName === 'fiatCurrency') {
        return null;
      }
      if (fieldName === 'cryptoCurrency') {
        return 'BTC';
      }
      return null;
    });

    const { result } = global.renderHookWithProps(renderData);
    const { setFiatAmount } = result.current;

    await act(async () => {
      setFiatAmount('100');
    });

    expect(mockGetQuotes).not.toHaveBeenCalled();
  });

  it('should not call getQuotes when crypto currency is missing', async () => {
    mockWatch.mockImplementation((fieldName) => {
      if (fieldName === 'fiatCurrency') {
        return 'USD';
      }
      if (fieldName === 'cryptoCurrency') {
        return null;
      }
      return null;
    });

    const { result } = global.renderHookWithProps(renderData);
    const { setFiatAmount } = result.current;

    await act(async () => {
      setFiatAmount('100');
    });

    expect(mockGetQuotes).not.toHaveBeenCalled();
  });

  it('should not call getQuotes when amount is invalid', async () => {
    const { result } = global.renderHookWithProps(renderData);
    const { setFiatAmount } = result.current;

    await act(async () => {
      setFiatAmount('invalid');
    });

    expect(mockGetQuotes).not.toHaveBeenCalled();
  });

  it('should handle out of limits scenario when all rates are not in limits', () => {
    const outOfLimitsData = {
      rates: [
        { minFiatAmount: '10', maxFiatAmount: '90', isInLimits: false },
        { minFiatAmount: '20', maxFiatAmount: '99', isInLimits: false }
      ]
    };

    usePaymentsStore.setState({ cryptoLimits: outOfLimitsData });

    const { result } = global.renderHookWithProps(renderData);
    const { setFiatAmount } = result.current;

    act(() => {
      setFiatAmount('100');
    });

    const { fiatLimitsError } = result.current;
    expect(fiatLimitsError).toBe('web.deposit.form.maxAmount_99_USD');
  });

  it('should handle empty limits gracefully', () => {
    usePaymentsStore.setState({ cryptoLimits: null });

    const { result } = global.renderHookWithProps(renderData);
    const { fiatLimitsError } = result.current;

    expect(fiatLimitsError).toBe('');
  });

  it('should handle empty rates array', () => {
    usePaymentsStore.setState({ cryptoLimits: { rates: [] } });

    const { result } = global.renderHookWithProps(renderData);
    const { fiatLimitsError } = result.current;

    expect(fiatLimitsError).toBe('');
  });

  it('should not call getQuotes when amount contains letters', async () => {
    const { result } = global.renderHookWithProps(renderData);
    const { setFiatAmount } = result.current;

    await act(async () => {
      setFiatAmount('1abc2');
    });

    expect(mockGetQuotes).not.toHaveBeenCalled();
  });
});
