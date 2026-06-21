import { getPathToSports } from './index';

describe('getPathToSports', () => {
  it('returns the cybersport path for cybersport id', () => {
    expect(getPathToSports('/sports', '/cybersport', 85)).toBe('/cybersport');
  });

  it('returns the regular sport path for other sport ids', () => {
    expect(getPathToSports('/sports', '/cybersport', 1)).toBe('/sports');
  });
});
