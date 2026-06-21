import { formatAmount } from '.';

describe('formatAmount', () => {
  it('should format positive numbers with two decimal places', () => {
    expect(formatAmount(1000)).toBe('1000.00');
    expect(formatAmount(42.5)).toBe('42.50');
    expect(formatAmount(1234567.89)).toBe('1234567.89');
  });
  it('should format zero correctly', () => {
    expect(formatAmount(0)).toBe('0.00');
  });
  it('should handle null or undefined input by returning "0.00"', () => {
    expect(formatAmount(null)).toBe('0.00');
    expect(formatAmount(undefined)).toBe('0.00');
  });
  it('should handle negative numbers', () => {
    expect(formatAmount(-42.5)).toBe('-42.50');
    expect(formatAmount(-1000)).toBe('-1000.00');
  });
  it('should format numbers without decimals correctly', () => {
    expect(formatAmount(500)).toBe('500.00');
  });
});
