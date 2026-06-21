import { renderHook } from '@testing-library/react';
import { useFiatAmountFormatter } from './index';

const mockUseI18n = jest.fn();

jest.mock('@namespace/i18n', () => ({
  useI18n: () => mockUseI18n()
}));

describe('useFiatAmountFormatter', () => {
  it('formats using language-specific separators', () => {
    mockUseI18n.mockReturnValue({ language: 'ua' });

    const { result } = renderHook(() => useFiatAmountFormatter());

    expect(result.current.fiatFormatter(1234.5)).toBe('1,234.50');
  });

  it('returns empty string for invalid input', () => {
    mockUseI18n.mockReturnValue({ language: 'en' });

    const { result } = renderHook(() => useFiatAmountFormatter());

    expect(result.current.fiatFormatter('invalid')).toBe('');
  });
});
