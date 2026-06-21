import { CountryItem } from '../types';
import getCodeByISOCode from './index';

const mockItems: CountryItem[] = [
  {
    phoneCode: '380',
    iso1Code: 'UA'
  }
];

describe('uikit/PhoneSearch/getCodeByISOCode', () => {
  it('pass valid argument', () => {
    const result = getCodeByISOCode(mockItems, 'UA');
    expect(result).toBe('380');
  });

  it('pass invalid argument', () => {
    const result = getCodeByISOCode(mockItems, 'RUA');
    expect(result).toBeUndefined();
  });
});
