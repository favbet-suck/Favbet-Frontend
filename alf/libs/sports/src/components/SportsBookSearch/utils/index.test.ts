import { sanitizeSearchValue } from '.';

describe('sanitizeSearchValue', () => {
  it('removes leading mixed special characters', () => {
    expect(sanitizeSearchValue('@#$value')).toBe('value');
  });

  it('preserves a string starting with a letter', () => {
    expect(sanitizeSearchValue('hello')).toBe('hello');
  });

  it('preserves a string starting with a number', () => {
    expect(sanitizeSearchValue('123abc')).toBe('123abc');
  });

  it('removes leading whitespace', () => {
    expect(sanitizeSearchValue('  hello')).toBe('hello');
  });
});
