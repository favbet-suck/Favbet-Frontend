import { getCodeByISOCode } from './index';

const mockItems = [
  {
    phoneCode: '380',
    iso1Code: 'UA'
  }
];

describe('libs/common/getCodeByISOCode', () => {
  it('pass valid argument', () => {
    const result = getCodeByISOCode(mockItems, 'UA');

    expect(result).toBe('380');
  });

  it('pass invalid argument', () => {
    const result = getCodeByISOCode(mockItems, 'RUA');

    expect(result).toBeUndefined();
  });

  it('returns undefined for missing items', () => {
    expect(getCodeByISOCode()).toBeUndefined();
  });

  it('returns undefined when value is not provided', () => {
    expect(getCodeByISOCode(mockItems)).toBeUndefined();
  });
});
