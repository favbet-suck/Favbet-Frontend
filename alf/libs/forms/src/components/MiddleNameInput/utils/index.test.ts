import { isMiddleName } from './index';

describe('forms/src/components/NameFieldInput/utils', () => {
  it('should call isMiddleName without props', () => {
    const result = isMiddleName();
    expect(result).toEqual(false);
  });

  it('should call isMiddleName with selectedCountry=BY', () => {
    const result = isMiddleName('BY');
    expect(result).toEqual(true);
  });
});
