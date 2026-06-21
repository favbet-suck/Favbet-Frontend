import { removeLangFromPathname } from './index';

describe('removeLangFromPathname', () => {
  it('removes the leading language segment', () => {
    expect(removeLangFromPathname('/en/sports/live')).toBe('/sports/live');
  });

  it('returns the original pathname when no language prefix exists', () => {
    expect(removeLangFromPathname('/sports/live')).toBe('/sports/live');
  });
});
