import { convertAmountToNumber } from './utils';

describe('convertAmountToNumber', () => {
  it('should convert formatted amount with spaces and commas to a number', () => {
    const expected = 1234.56;
    expect(convertAmountToNumber('1 234,56')).toBe(expected);
  });

  it('should convert formatted amount with dots and spaces to a number', () => {
    const expected = 1234.56;
    expect(convertAmountToNumber('1 234.56')).toBe(expected);
  });

  it('should convert amount with no spaces or formatting to a number', () => {
    const expected = 1234.56;
    expect(convertAmountToNumber('1234.56')).toBe(expected);
  });

  it('should handle integer values without any decimals', () => {
    const expected = 1000;
    expect(convertAmountToNumber('1 000')).toBe(expected);
  });

  it('should return NaN for invalid formatted strings', () => {
    expect(convertAmountToNumber('invalid string')).toBeNaN();
  });
});
