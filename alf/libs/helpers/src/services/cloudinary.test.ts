import { populateUrlWithCurrentHost } from './cloudinary';

jest.mock('@namespace/helpers', () => ({
  asyncAttempt: jest.fn().mockImplementation(async (fn, ...args) => {
    await fn(...args);
    return [null, { json: jest.fn() }];
  })
}));

describe('populateUrlWithCurrentHost: ', () => {
  const originalWindowLocation = window.location;

  beforeEach(() => {
    Object.defineProperty(window, 'location', {
      value: { host: 'example.com', hostname: 'example' },
      writable: true
    });
  });

  afterEach(() => {
    Object.defineProperty(window, 'location', {
      value: originalWindowLocation
    });
  });

  it('should populate the URL with the current host in production mode', () => {
    const url = 'https://another-domain.com/path';
    const expectedUrl = 'https://example.com/path';

    expect(populateUrlWithCurrentHost(url)).toBe(expectedUrl);
  });

  it('should handle URLs with query parameters', () => {
    const url = 'https://another-domain.com/path?query=value';
    const expectedUrl = 'https://example.com/path?query=value';

    expect(populateUrlWithCurrentHost(url)).toBe(expectedUrl);
  });

  it('should handle URLs with fragments', () => {
    const url = 'https://another-domain.com/path#section';
    const expectedUrl = 'https://example.com/path#section';

    expect(populateUrlWithCurrentHost(url)).toBe(expectedUrl);
  });
});
