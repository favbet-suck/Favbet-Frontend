import { testRegex } from './index';

describe('testRegex', () => {
  it('returns false for empty text', () => {
    expect(testRegex(/abc/, '')).toBe(false);
  });

  it('tests the trimmed input value', () => {
    expect(testRegex(/^abc$/, '  abc  ')).toBe(true);
  });
});
