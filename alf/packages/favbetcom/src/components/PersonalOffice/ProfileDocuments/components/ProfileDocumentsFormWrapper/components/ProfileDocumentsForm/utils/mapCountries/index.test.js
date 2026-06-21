import mapCountries from './index';

describe('PersonalOffice/ProfileDocumentsForm/mapCountries', () => {
  it('should return valid array', () => {
    const items = {
      countryName: 'Ukraine',
      iso1Code: 'UA'
    };
    const result = mapCountries(items);
    const expected = {
      name: 'Ukraine',
      value: 'UA'
    };

    expect(result).toStrictEqual(expected);
  });
});
