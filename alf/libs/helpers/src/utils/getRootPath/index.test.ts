import getRootPath from './index';

const path = '/sports/sport/soccer/';

describe('getRootHostName', () => {
  it('check return value if hostname "www.com"', () => {
    expect(getRootPath(path)).toBe('/sports');
  });
  it('check typeof of return value', () => {
    expect(typeof getRootPath(path)).toBe('string');
  });
});
