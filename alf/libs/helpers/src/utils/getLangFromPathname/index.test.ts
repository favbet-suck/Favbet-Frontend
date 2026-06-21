import { getLangFromPathname } from './index';

describe('getLangFromPathname', () => {
  it('returns the leading language segment', () => {
    expect(getLangFromPathname('/uk/sports/live')).toBe('uk');
  });

  it('returns an empty string when the pathname has no language segment', () => {
    expect(getLangFromPathname('/sports/live')).toBe('');
  });
});
