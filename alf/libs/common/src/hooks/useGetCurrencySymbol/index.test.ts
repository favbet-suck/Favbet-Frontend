import { renderHook } from '@testing-library/react';
import { useGetCurrencySymbol } from './index';

const mockUseOtherSettings = jest.fn();
const mockUseI18n = jest.fn();

jest.mock('@namespace/cms', () => ({
  useOtherSettings: () => mockUseOtherSettings()
}));

jest.mock('@namespace/i18n', () => ({
  useI18n: () => mockUseI18n()
}));

describe('useGetCurrencySymbol', () => {
  it('returns formatted symbol when enabled', () => {
    mockUseOtherSettings.mockReturnValue({ isDisplayCurrencySymbol: true });
    mockUseI18n.mockReturnValue({
      c: { formatCurrencySymbol: (currency: string) => `(${currency})` }
    });

    const { result } = renderHook(() => useGetCurrencySymbol());

    expect(result.current('USD')).toBe('(USD)');
  });

  it('returns currency code when disabled', () => {
    mockUseOtherSettings.mockReturnValue({ isDisplayCurrencySymbol: false });
    mockUseI18n.mockReturnValue({
      c: { formatCurrencySymbol: (currency: string) => `(${currency})` }
    });

    const { result } = renderHook(() => useGetCurrencySymbol());

    expect(result.current('EUR')).toBe('EUR');
  });
});
