import getISOCodeByCode from './index';

type Item = {
  phoneCode: string;
  iso1Code: string;
};

const mockItems: Item[] = [
  {
    phoneCode: '380',
    iso1Code: 'UA'
  }
];

describe('uikit/PhoneSearch/getISOCodeByCode', () => {
  it('pass valid argument', () => {
    const result = getISOCodeByCode(mockItems, '380');
    expect(result).toBe('UA');
  });

  it('pass invalid argument', () => {
    const result = getISOCodeByCode(mockItems, '000');
    expect(result).toBeUndefined();
  });
});
