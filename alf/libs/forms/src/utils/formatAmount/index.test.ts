import { formatAmount } from './index';

describe('formatAmount', () => {
  it('should remove leading zeros from numbers', () => {
    const result = formatAmount('000123');
    const expected = '123';

    expect(result).toEqual(expected);
  });

  it('should return empty string for single zero number when "allowNull" is false', () => {
    const result = formatAmount('0');
    const expected = '';

    expect(result).toEqual(expected);
  });

  it('should leave a zero number when "allowNull" is true', () => {
    const result = formatAmount('0', { allowNull: true });
    const expected = '0';

    expect(result).toEqual(expected);
  });

  it('should return empty string for single zero number', () => {
    const result = formatAmount('0');
    const expected = '';

    expect(result).toEqual(expected);
  });

  it('should handle single digit numbers', () => {
    const result = formatAmount('5');
    const expected = '5';

    expect(result).toEqual(expected);
  });

  it('should handle empty string', () => {
    const result = formatAmount('');
    const expected = '';

    expect(result).toEqual(expected);
  });

  it('should handle strings with spaces', () => {
    const result = formatAmount(' 123 ');
    const expected = '123';

    expect(result).toEqual(expected);
  });

  it('should return the original string if it is not a number', () => {
    const result = formatAmount('abc');
    const expected = 'abc';

    expect(result).toEqual(expected);
  });

  it('should remove "-" symbol', () => {
    const result = formatAmount('-a-b-');
    const expected = 'ab';

    expect(result).toEqual(expected);
  });

  it('should not allow more than one leading zero for floating point numbers', () => {
    const result = formatAmount('00.5');
    const expected = '0.5';

    expect(result).toEqual(expected);
  });

  it('should not allow more than one leading zero for floating point numbers with comma', () => {
    const result = formatAmount('00,5');
    const expected = '0,5';

    expect(result).toEqual(expected);
  });
});
