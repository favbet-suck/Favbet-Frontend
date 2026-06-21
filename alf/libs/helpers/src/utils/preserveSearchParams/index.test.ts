import { preserveSearchParams } from '.';

describe('preserveSearchParams', () => {
  const originalLocation = window.location;
  beforeEach(() => {
    // @ts-expect-error tests
    delete window.location;
    // @ts-expect-error tests
    window.location = {
      search: '?foo=4&bar=5&baz=6'
    } as unknown as Location;
  });

  afterAll(() => {
    // @ts-expect-error tests
    window.location = originalLocation;
  });

  it('should return null when paramNames is an empty array', () => {
    const result = preserveSearchParams([], '?foo=1&bar=2&baz=3');
    expect(result).toBeNull();
  });

  it('should return URLSearchParams when selected param is present', () => {
    const result = preserveSearchParams(['foo', 'baz'], '?foo=1&bar=2&baz=3');
    expect(result).not.toBeNull();
  });

  it('should return URLSearchParams with selected parameters: first', () => {
    const result = preserveSearchParams(['foo', 'baz'], '?foo=1&bar=2&baz=3');

    const params = result as URLSearchParams;
    expect(params.get('foo')).toBe('1');
  });

  it('should return URLSearchParams with selected parameters: second', () => {
    const result = preserveSearchParams(['foo', 'baz'], '?foo=1&bar=2&baz=3');

    const params = result as URLSearchParams;
    expect(params.get('baz')).toBe('3');
  });

  it('should not return extra parameters', () => {
    const result = preserveSearchParams(['foo', 'baz'], '?foo=1&bar=2&baz=3');

    const params = result as URLSearchParams;
    expect(params.get('bar')).toBeNull();
  });

  it('should return null when none of the paramNames are present', () => {
    const result = preserveSearchParams(['nonexistent'], '?foo=1&bar=2&baz=3');
    expect(result).toBeNull();
  });

  it('should treat empty string as a valid search', () => {
    const result = preserveSearchParams(['foo', 'baz'], '');
    expect(result).toBeNull();
  });

  it('should fall back to window.location.search if search is not provided', () => {
    const result = preserveSearchParams(['foo']);
    expect(result).not.toBeNull();

    const params = result as URLSearchParams;
    expect(params.get('foo')).toBe('4');
  });
});
