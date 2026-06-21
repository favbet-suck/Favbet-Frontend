import filterByCountryOrCode from '.';

type CountryItem = {
  countryName: string;
  phoneCode: string;
};

const mockItem: CountryItem = {
  countryName: 'United Arab Emirates',
  phoneCode: '784'
};

describe('uikit/PhoneSearch/filterByCountryOrCode', () => {
  it('pass partially matched "countryName"', () => {
    const curriedArab = filterByCountryOrCode('Arab');
    const result = curriedArab(mockItem);

    expect(result).toBeTruthy();
  });

  it('pass mismatched "countryName"', () => {
    const curriedArab = filterByCountryOrCode('Ukr');
    const result = curriedArab(mockItem);

    expect(result).toBeFalsy();
  });

  it('pass partially matched "phoneCode"', () => {
    const curriedArab = filterByCountryOrCode('78');
    const result = curriedArab(mockItem);

    expect(result).toBeTruthy();
  });

  it('pass empty string', () => {
    const curriedArab = filterByCountryOrCode('');
    const result = curriedArab(mockItem);

    expect(result).toBeTruthy();
  });
});
