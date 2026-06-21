import { getCookie } from '@namespace/helpers';
import { FE_TEST_COOKIE } from '../../constants';
import getFETestsFromCookie from './index';

jest.mock('@namespace/helpers', () => ({
  getCookie: jest.fn()
}));

describe('getFETestsFromCookie', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should return parsed AB tests from the cookie if the cookie exists', () => {
    const mockABTestMap = JSON.stringify({
      test1: 'variantA',
      test2: 'variantB'
    });

    (getCookie as jest.Mock).mockReturnValue(mockABTestMap);

    const result = getFETestsFromCookie();
    expect(getCookie).toHaveBeenCalledWith(FE_TEST_COOKIE, '');
    expect(result).toEqual({ test1: 'variantA', test2: 'variantB' });
  });

  it('should return an empty object if the cookie does not exist', () => {
    (getCookie as jest.Mock).mockReturnValue(null);

    const result = getFETestsFromCookie();
    expect(getCookie).toHaveBeenCalledWith(FE_TEST_COOKIE, '');
    expect(result).toEqual({});
  });

  it('should return an empty object if parsing the cookie fail', () => {
    (getCookie as jest.Mock).mockReturnValue('invalid-json');

    const result = getFETestsFromCookie();
    expect(getCookie).toHaveBeenCalledWith(FE_TEST_COOKIE, '');
    expect(result).toEqual({});
  });

  it('should handle unexpected errors and return an empty object', () => {
    (getCookie as jest.Mock).mockReturnValue(() => {
      throw new Error('Unexpected error');
    });

    const result = getFETestsFromCookie();
    expect(getCookie).toHaveBeenCalledWith(FE_TEST_COOKIE, '');
    expect(result).toEqual({});
  });
});
