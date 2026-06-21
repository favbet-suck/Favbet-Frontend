import { replaceNumbersForDecimal } from './index';

describe('replaceNumbersForDecimal', () => {
  it('should replace a comma with a dot in a valid number', () => {
    expect(replaceNumbersForDecimal('123,45')).toBe('123.45');
  });

  it('should return the input value unchanged if it is already valid with a dot', () => {
    expect(replaceNumbersForDecimal('123.45')).toBe('123.45');
  });

  it('should return undefined for an invalid number format', () => {
    expect(replaceNumbersForDecimal('123.456')).toBeUndefined();
  });

  it('should handle input with no decimal separator and return as is', () => {
    expect(replaceNumbersForDecimal('123')).toBe('123');
  });

  it('should return undefined for non-numeric input', () => {
    expect(replaceNumbersForDecimal('abc')).toBeUndefined();
  });

  it('should handle custom number of decimal places correctly', () => {
    expect(replaceNumbersForDecimal('123.456', 3)).toBe('123.456');
  });

  it('should return undefined if decimal places exceed the custom limit', () => {
    expect(replaceNumbersForDecimal('123.4567', 3)).toBeUndefined();
  });

  it('should handle input with numbers followed only by a decimal separator', () => {
    expect(replaceNumbersForDecimal('123.')).toBe('123.');
  });
});
