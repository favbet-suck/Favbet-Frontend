import patterns from './index';

describe('patterns', () => {
  it('should return not empty object', () => {
    const result = patterns;
    const lessMore = result.lessMore(1, 2);
    expect(lessMore).toEqual(new RegExp(`^.{1,2}$`, 'g'));
    expect(typeof result === 'object').toEqual(true);
  });
});

describe('charsAndDigitsOnly', () => {
  it('should fail when only digits', () => {
    const result = patterns.charsAndDigitsOnly.test('111');
    const expected = false;

    expect(result).toEqual(expected);
  });

  it('should fail when only letters', () => {
    const result = patterns.charsAndDigitsOnly.test('test');
    const expected = false;

    expect(result).toEqual(expected);
  });

  it('should pass when numbers and digits present', () => {
    const result = patterns.charsAndDigitsOnly.test('Test1111');
    const expected = true;

    expect(result).toEqual(expected);
  });
});
