import { getCountryByPhoneNumber } from './index';

describe('getCountryByPhoneNumber', () => {
  const item = { phoneCode: '111', isoCode: 'ISO-2' };
  const countries = [{ phoneCode: '11', isoCode: 'ISO-1' }, item];

  it('should return matched country with longest code first', () => {
    const result = getCountryByPhoneNumber(countries, '+111');

    expect(result).toStrictEqual(item);
  });

  it('returns undefined when no code matches', () => {
    const result = getCountryByPhoneNumber(countries, '+999');

    expect(result).toBeUndefined();
  });

  it('returns undefined with default arguments', () => {
    const result = getCountryByPhoneNumber();

    expect(result).toBeUndefined();
  });

  it('uses default value when value is undefined', () => {
    const result = getCountryByPhoneNumber(countries, undefined);

    expect(result).toBeUndefined();
  });

  it('sorts by phone code length when codes are reversed', () => {
    const reversed = [item, { phoneCode: '1', isoCode: 'ISO-0' }];

    const result = getCountryByPhoneNumber(reversed, '+111');

    expect(result).toStrictEqual(item);
  });

  it('handles shorter codes first in sorting', () => {
    const list = [
      { phoneCode: '1', isoCode: 'ISO-0' },
      { phoneCode: '222', isoCode: 'ISO-3' }
    ];

    const result = getCountryByPhoneNumber(list, '+222');

    expect(result).toStrictEqual({ phoneCode: '222', isoCode: 'ISO-3' });
  });
});
