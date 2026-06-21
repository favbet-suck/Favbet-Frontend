import { isDevEnvironment } from '.';

describe('isDevEnvironment()', () => {
  const originalLocation = window.location;

  afterEach(() => {
    // Restore the original window.location after each test
    Object.defineProperty(window, 'location', {
      value: originalLocation,
      writable: true,
      configurable: true
    });
  });

  const mockHostname = (hostname: string) => {
    Object.defineProperty(window, 'location', {
      value: {
        ...window.location,
        hostname
      },
      writable: true,
      configurable: true
    });
  };

  it('returns true for localhost', () => {
    mockHostname('localhost');
    expect(isDevEnvironment()).toBe(true);
  });

  it('returns true for cc2.betinvest.me', () => {
    mockHostname('cc2.betinvest.me');
    expect(isDevEnvironment()).toBe(true);
  });

  it('returns true for hostnames starting with "prev"', () => {
    mockHostname('prev.cc2.prod.bid');
    expect(isDevEnvironment()).toBe(true);

    mockHostname('prev2.cc2.prod.bid');
    expect(isDevEnvironment()).toBe(true);
  });

  it('returns false for unrelated hostnames', () => {
    mockHostname('production.com');
    expect(isDevEnvironment()).toBe(false);

    mockHostname('example.com');
    expect(isDevEnvironment()).toBe(false);
  });
});
