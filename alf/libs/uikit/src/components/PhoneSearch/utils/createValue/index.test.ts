import createValue from './index';

type CountryItem = {
  phoneCode: string;
  iso1Code: string;
};

const mockCodesList: CountryItem[] = [
  {
    phoneCode: '380',
    iso1Code: 'UA'
  },
  {
    phoneCode: '004',
    iso1Code: 'AF'
  }
];

describe('uikit/PhoneSearch/createValue', () => {
  it('with params: "number": "380"', () => {
    const contextData = {
      valueProp: {
        number: '004',
        isoCode: 'AF'
      },
      codesListItems: mockCodesList
    };
    const initCreateValue = createValue(contextData);
    const result = initCreateValue('380');
    const expected = {
      number: '380',
      isoCode: 'UA'
    };

    expect(result).toStrictEqual(expected);
  });

  it('with params: "number": null, "isoCode": "UA"', () => {
    const contextData = {
      valueProp: {
        number: '004',
        isoCode: 'AF'
      },
      codesListItems: mockCodesList
    };
    const initCreateValue = createValue(contextData);
    const result = initCreateValue(null, 'UA');
    const expected = {
      number: '380',
      isoCode: 'UA'
    };

    expect(result).toStrictEqual(expected);
  });

  it('with nullable params', () => {
    const contextData = {
      valueProp: {
        number: '004',
        isoCode: 'AF'
      },
      codesListItems: mockCodesList
    };
    const initCreateValue = createValue(contextData);
    const result = initCreateValue(null, null);
    const expected = {
      number: '004',
      isoCode: 'AF'
    };

    expect(result).toStrictEqual(expected);
  });
});
