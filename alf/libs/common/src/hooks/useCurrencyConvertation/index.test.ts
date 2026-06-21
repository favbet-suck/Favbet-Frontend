import { renderHook } from '@testing-library/react';
import { useCurrencyConvertation } from './index';

const mockUseSiteSettings = jest.fn();
const mockUseI18n = jest.fn();
const mockUseGetCurrencySymbol = jest.fn();

jest.mock('@namespace/cms', () => ({
  useSiteSettings: () => mockUseSiteSettings()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => mockUseI18n()
}));

jest.mock('../useGetCurrencySymbol', () => ({
  useGetCurrencySymbol: () => mockUseGetCurrencySymbol()
}));

describe('useCurrencyConvertation', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseGetCurrencySymbol.mockReturnValue((currency: string) => currency);
    mockUseI18n.mockReturnValue({
      c: {
        toNumber: (value: string) => Number(value),
        formatCurrency: (value: number) => `~${value}`
      }
    });
    mockUseSiteSettings.mockReturnValue({
      otherSettings: {
        currencyConvertationInfo: {
          enabled: true,
          rate: 2,
          name: 'EUR',
          convertations: {
            USD: { rate: 4, to: 'GBP' }
          }
        }
      }
    });
  });

  it('converts string amounts with custom rate', () => {
    const { result } = renderHook(() => useCurrencyConvertation());

    const converted = result.current.getConvertedAmount({
      amount: '4/8',
      additionalFormatting: true,
      currency: 'USD'
    });

    expect(converted).toEqual({
      amounts: ['~1', '~2'],
      currency: 'GBP'
    });
  });

  it('returns default for non-string amount', () => {
    const { result } = renderHook(() => useCurrencyConvertation());

    const converted = result.current.getConvertedAmount({
      amount: 10,
      currency: 'EUR'
    });

    expect(converted).toEqual({
      amounts: ['0 '],
      currency: 'EUR'
    });
  });
});
