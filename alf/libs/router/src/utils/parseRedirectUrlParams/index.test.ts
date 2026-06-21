import { parseRedirectUrlParams } from './index';

describe('parseRedirectUrlParams', () => {
  it('returns empty object for empty input', () => {
    expect(parseRedirectUrlParams()).toEqual({});
  });

  it('returns empty object when there is no query string', () => {
    expect(parseRedirectUrlParams('https://test.com')).toEqual({});
  });

  it('parses query parameters into an object', () => {
    expect(
      parseRedirectUrlParams('https://test.com?first=first&second=second')
    ).toEqual({
      first: 'first',
      second: 'second'
    });
  });
});
