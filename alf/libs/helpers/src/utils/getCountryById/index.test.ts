import getCountryById from './index';

describe('getCountryById', () => {
  const countries = [
    { iso1Code: 'UA', countryName: 'Ukraine' },
    { iso1Code: 'GB', countryName: 'United Kingdom' }
  ];

  it('returns the matching country case-insensitively', () => {
    expect(getCountryById(countries, 'ua')).toEqual(countries[0]);
  });

  it('returns undefined when no country matches', () => {
    expect(getCountryById(countries, 'DE')).toBeUndefined();
  });

  it('handles items without iso codes and missing country id', () => {
    expect(getCountryById([{ countryName: 'Unknown' }], undefined)).toEqual({
      countryName: 'Unknown'
    });
  });
});
