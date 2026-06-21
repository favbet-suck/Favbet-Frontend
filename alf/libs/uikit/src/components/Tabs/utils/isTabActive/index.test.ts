import { isTabActive } from './index';

describe('isTabActive', () => {
  it('should return false if link is undefined', () => {
    const result = isTabActive('/personal-office/balance/deposit');

    expect(result).toEqual(false);
  });

  it('should return false if link is an empty string', () => {
    const result = isTabActive('/personal-office/balance/deposit', '');

    expect(result).toEqual(false);
  });

  it('should return false if pathname contains link as a substring but not as a proper segment', () => {
    const result = isTabActive(
      '/personal-office/balance/deposit-history',
      '/personal-office/balance/deposit'
    );

    expect(result).toEqual(false);
  });

  it('should return false if pathname does not include link', () => {
    const result = isTabActive(
      '/personal-office/balance/withdraw',
      '/personal-office/balance/deposit'
    );

    expect(result).toEqual(false);
  });

  it('should return true if pathname matches link exactly', () => {
    const result = isTabActive(
      '/personal-office/profile/data',
      '/personal-office/profile/data'
    );

    expect(result).toEqual(true);
  });

  it('should return true if pathname has trailing slash and link does not', () => {
    const result = isTabActive(
      '/personal-office/profile/data/',
      '/personal-office/profile/data'
    );

    expect(result).toEqual(true);
  });

  it('should return true if link has trailing slash and pathname does not', () => {
    const result = isTabActive(
      '/personal-office/profile/data',
      '/personal-office/profile/data/'
    );

    expect(result).toEqual(true);
  });

  it('should return true if both have trailing slash', () => {
    const result = isTabActive(
      '/personal-office/profile/data/',
      '/personal-office/profile/data/'
    );

    expect(result).toEqual(true);
  });

  it('should return true if pathname has query parameters and matches link', () => {
    const result = isTabActive(
      '/personal-office/profile/data?isRedirectedFromDiia=true',
      '/personal-office/profile/data'
    );

    expect(result).toEqual(true);
  });

  it('should return true if pathname has query parameters with trailing slash', () => {
    const result = isTabActive(
      '/personal-office/profile/data/?isRedirectedFromDiia=true',
      '/personal-office/profile/data'
    );

    expect(result).toEqual(true);
  });

  it('should return true if pathname has multiple query parameters', () => {
    const result = isTabActive(
      '/personal-office/profile/data?param1=value1&param2=value2',
      '/personal-office/profile/data'
    );

    expect(result).toEqual(true);
  });

  it('should return false if pathname with query does not match link', () => {
    const result = isTabActive(
      '/personal-office/profile/changepass?redirect=true',
      '/personal-office/profile/data'
    );

    expect(result).toEqual(false);
  });

  it('should handle multiple trailing slashes', () => {
    const result = isTabActive(
      '/personal-office/profile/data//',
      '/personal-office/profile/data'
    );

    expect(result).toEqual(true);
  });

  it('should handle complex case with slashes and query params', () => {
    const result = isTabActive(
      '/personal-office/profile/data//?param=value&other=test',
      '/personal-office/profile/data/'
    );

    expect(result).toEqual(true);
  });
});
