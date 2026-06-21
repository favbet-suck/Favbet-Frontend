import removeParamsFromQuery from './index';

describe('removeParamsFromQuery', () => {
  const OriginalURLSearchParams = global.URLSearchParams;

  afterEach(() => {
    global.URLSearchParams = OriginalURLSearchParams;
  });

  it('removes the provided params from the query string', () => {
    expect(removeParamsFromQuery('?sport=1&lang=en', ['lang'])).toBe(
      '?sport=1'
    );
  });

  it('returns an empty string when all params are removed', () => {
    expect(removeParamsFromQuery('?lang=en', ['lang'])).toBe('');
  });

  it('returns the original query when URLSearchParams is unavailable', () => {
    // @ts-expect-error test-only fallback branch
    global.URLSearchParams = undefined;

    expect(removeParamsFromQuery('?lang=en', ['lang'])).toBe('?lang=en');
  });
});
