import extractNumber from '.';

describe('uikit/PhoneSearch/extractNumber', () => {
  it('with argument: "1e1"', () => {
    const result = extractNumber('1e1');
    expect(result).toBe('11');
  });

  it('with argument: "abc"', () => {
    const result = extractNumber('abc');
    expect(result).toBe('');
  });
});
