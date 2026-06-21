import { createPattern } from '.';

describe('libs/validators/src/core/createPattern', () => {
  it('should return a pattern object with value and message', () => {
    const mockFn = (prefix: unknown) => ({
      value: new RegExp(`^${prefix}`),
      message: 'Invalid format'
    });

    const patternFn = createPattern(mockFn);

    const result = patternFn(['AB']);
    const expected = {
      pattern: {
        value: /^AB/,
        message: 'Invalid format'
      }
    };

    expect(result).toEqual(expected);

    expect(result.pattern.value.test('AB123')).toBe(true);
    expect(result.pattern.value.test('XX123')).toBe(false);
  });

  it('should handle default empty params', () => {
    const mockFn = () => ({
      value: /^[a-z]+$/,
      message: 'Only lowercase letters allowed'
    });

    const patternFn = createPattern(mockFn);

    const result = patternFn();

    expect(result.pattern.value.test('abc')).toBe(true);
    expect(result.pattern.value.test('ABC')).toBe(false);
  });
});
