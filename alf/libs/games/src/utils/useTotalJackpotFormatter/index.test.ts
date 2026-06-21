import { renderHook } from '@testing-library/react';
import { useGetNumberOfDecimalPlaces } from '@namespace/common';
import { formatNumToAmount } from '../index';
import { useTotalJackpotFormatter } from '.';

jest.mock('@namespace/common', () => ({
  useGetNumberOfDecimalPlaces: jest.fn()
}));

jest.mock('@namespace/i18n', () => {
  const actualI18n = jest.requireActual('@namespace/i18n');
  return {
    ...actualI18n,
    useI18n: jest.fn(() => actualI18n.useI18n())
  };
});

jest.mock('../index', () => ({
  formatNumToAmount: jest.fn()
}));

describe('useTotalJackpotFormatter', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should format the total with currency sign when currency is available', () => {
    const currency = 'USD';
    const num = 1234567.89;
    const showCents = true;

    (useGetNumberOfDecimalPlaces as jest.Mock).mockReturnValue(2);
    (formatNumToAmount as jest.Mock).mockReturnValue(num);

    const { result } = renderHook(() =>
      useTotalJackpotFormatter(currency, showCents)
    );

    const formattedJackpot = result.current(num);

    expect(formattedJackpot).toBe('1 234 567.89 $');
  });

  it('should format the total without currency sign, just with currency name when currency is unavailable', () => {
    const currency = 'XYZ';
    const num = 1234567.89;
    const showCents = true;

    (useGetNumberOfDecimalPlaces as jest.Mock).mockReturnValue(2);
    (formatNumToAmount as jest.Mock).mockReturnValue(num);

    const { result } = renderHook(() =>
      useTotalJackpotFormatter(currency, showCents)
    );

    const formattedJackpot = result.current(num);

    expect(formattedJackpot).toBe('1 234 567.89 XYZ');
  });
});
