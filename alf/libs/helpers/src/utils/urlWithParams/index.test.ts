import { urlWithParams } from './index';

describe('urlWithParams', () => {
  const url = '/promos/promo';

  it('should format URL with parameters', () => {
    const args = { param1: 'value1', param2: 'value2' };

    const result = urlWithParams(url, args);

    const expected = '/promos/promo?param1=value1&param2=value2';
    expect(result).toEqual(expected);
  });

  it('should handle empty parameters', () => {
    const result = urlWithParams(url, {});

    expect(result).toEqual('/promos/promo?');
  });
});
