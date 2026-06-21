import { getPathFromUrl } from './index';

describe('getPathFromUrl', () => {
  it('should return the path from a valid URL', () => {
    const url = 'https://example.com/some/path';
    const expected = '/some/path';

    const result = getPathFromUrl(url);

    expect(result).toEqual(expected);
  });

  it('should return "/" for root URL', () => {
    const url = 'https://example.com/';
    const expected = '/';

    const result = getPathFromUrl(url);
    expect(result).toEqual(expected);
  });

  it('should return the correct path for a URL with query parameters', () => {
    const url = 'https://example.com/some/path?query=123';
    const expected = '/some/path';

    const result = getPathFromUrl(url);

    expect(result).toEqual(expected);
  });

  it('should return the correct path for a URL with a hash', () => {
    const url = 'https://example.com/some/path#section';
    const expected = '/some/path';

    const result = getPathFromUrl(url);

    expect(result).toEqual(expected);
  });

  it('should handle URLs with subdomains correctly', () => {
    const url = 'https://sub.example.com/some/path';
    const expected = '/some/path';

    const result = getPathFromUrl(url);

    expect(result).toEqual(expected);
  });
});
