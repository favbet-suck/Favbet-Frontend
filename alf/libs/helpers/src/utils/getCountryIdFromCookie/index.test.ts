import { COOKIES_KEYS } from '../../constants';
import { getCookie } from '../cookies';
import getCountryIdFromCookie from './index';

jest.mock('../cookies', () => ({
  getCookie: jest.fn()
}));

describe('getCountryIdFromCookie', () => {
  beforeEach(() => {
    (getCookie as jest.Mock).mockReset();
  });

  it('prefers the test country cookie when it exists', () => {
    (getCookie as jest.Mock)
      .mockReturnValueOnce('UA')
      .mockReturnValueOnce('GB');

    expect(getCountryIdFromCookie()).toBe('UA');
    expect(getCookie).toHaveBeenNthCalledWith(
      1,
      COOKIES_KEYS.TEST_COUNTRY_ID,
      undefined
    );
  });

  it('falls back to the regular country cookie', () => {
    (getCookie as jest.Mock)
      .mockReturnValueOnce(undefined)
      .mockReturnValueOnce('GB');

    expect(getCountryIdFromCookie()).toBe('GB');
    expect(getCookie).toHaveBeenNthCalledWith(
      1,
      COOKIES_KEYS.TEST_COUNTRY_ID,
      undefined
    );
    expect(getCookie).toHaveBeenNthCalledWith(
      2,
      COOKIES_KEYS.COUNTRY_ID,
      undefined
    );
  });
});
