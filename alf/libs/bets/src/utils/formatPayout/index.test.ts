import { formatPayout } from './index';

describe('formatPayout', () => {
  it('should format the payout with currency when a valid payout is provided', () => {
    const result = formatPayout('123.45', 'USD');
    expect(result).toBe('123.45 USD');
  });

  it('should default to "0.00" when payout is an empty string', () => {
    const result = formatPayout('', 'USD');
    expect(result).toBe('0.00 USD');
  });

  it('should handle payout as 0 and append the currency', () => {
    const result = formatPayout('0', 'USD');
    expect(result).toBe('0 USD');
  });

  it('should format payout correctly when given a decimal value', () => {
    const result = formatPayout('987.65', 'EUR');
    expect(result).toBe('987.65 EUR');
  });

  it('should handle non-numeric input gracefully by converting to number and appending currency', () => {
    const result = formatPayout('abc', 'USD');
    expect(result).toBe('NaN USD');
  });
});
