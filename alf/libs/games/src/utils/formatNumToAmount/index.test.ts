import { formatNumToAmount } from '.';

describe('formatNumToAmount', () => {
  it('should format number with default options (showing 2 decimal places)', () => {
    expect(
      formatNumToAmount({ num: 1234567.89, numberOfDecimalPlaces: 2 })
    ).toBe('1 234 567.89');
  });
  it('should format number without cents when showCents is false', () => {
    expect(
      formatNumToAmount({
        num: 1234567.89,
        showCents: false,
        numberOfDecimalPlaces: 2
      })
    ).toBe('1 234 568');
  });
  it('should format number with custom number of decimal places', () => {
    expect(
      formatNumToAmount({ num: 1234567.89123, numberOfDecimalPlaces: 3 })
    ).toBe('1 234 567.891');
  });
  it('should format whole numbers correctly with showCents = true', () => {
    expect(
      formatNumToAmount({
        num: 1000,
        showCents: true,
        numberOfDecimalPlaces: 2
      })
    ).toBe('1 000.00');
  });
  it('should handle negative numbers correctly', () => {
    expect(
      formatNumToAmount({ num: -9876543.21, numberOfDecimalPlaces: 2 })
    ).toBe('-9 876 543.21');
  });
  it('should format zero correctly with default settings', () => {
    expect(formatNumToAmount({ num: 0, numberOfDecimalPlaces: 2 })).toBe(
      '0.00'
    );
  });
  it('should format small decimal numbers correctly with showCents and custom decimal places', () => {
    expect(formatNumToAmount({ num: 0.123456, numberOfDecimalPlaces: 4 })).toBe(
      '0.1235'
    );
  });
  it('should handle large numbers with default settings', () => {
    expect(
      formatNumToAmount({ num: 9876543210.99, numberOfDecimalPlaces: 2 })
    ).toBe('9 876 543 210.99');
  });
});
