import formatInputToInteger from './index';

describe('formatInputToInteger', () => {
  it('should remove non-digit characters', () => {
    const input = '1a2b3c';
    const expected = '123';

    expect(formatInputToInteger(input)).toBe(expected);
  });

  it('should handle empty strings', () => {
    const input = '';
    const expected = '';

    expect(formatInputToInteger(input)).toBe(expected);
  });

  it('should handle strings with no decimals correctly', () => {
    const input = '42';
    const expected = '42';

    expect(formatInputToInteger(input)).toBe(expected);
  });

  it('should handle strings with only non-digit characters', () => {
    const input = 'abc';
    const expected = '';

    expect(formatInputToInteger(input)).toBe(expected);
  });
});
