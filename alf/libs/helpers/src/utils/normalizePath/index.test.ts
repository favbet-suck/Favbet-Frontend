import { normalizePath } from './index';

describe('normalizePath', () => {
  it('removes leading and trailing slashes', () => {
    expect(normalizePath('/sports/live/')).toBe('sports/live');
  });

  it('returns an empty string for an empty path', () => {
    expect(normalizePath()).toBe('');
  });
});
