import { formatAmount } from './index';

describe('libs/common/utils/formatAmount', () => {
  it('returns original value for invalid input', () => {
    expect(formatAmount(null)).toBeNull();
    expect(formatAmount(undefined)).toBeUndefined();
    expect(formatAmount('')).toBe('');
    expect(formatAmount('not-a-number')).toBe('not-a-number');
  });

  it('formats with default config', () => {
    expect(formatAmount(1234.5)).toBe('1,234.50');
  });

  it('formats with custom config', () => {
    expect(
      formatAmount('12.3456', {
        amountMaxFactor: 3,
        amountMinFactor: 1,
        local: 'de-DE'
      })
    ).toBe('12,346');
  });
});
