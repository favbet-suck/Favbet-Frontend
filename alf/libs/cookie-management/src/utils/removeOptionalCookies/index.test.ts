import { removeCookie } from '@namespace/helpers';
import { CookieTypes } from '../../types';
import { removeOptionalCookies } from './index';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  COOKIE_MANAGEMENT_TYPES: {
    NECESSARY: 'necessary',
    FUNCTIONAL: 'functional',
    ANALYTICAL: 'analytical'
  },
  removeCookie: jest.fn()
}));

jest.mock('../getRootDomain', () => ({
  getRootDomain: jest.fn(() => '.example.com')
}));

const functionalCookie: CookieTypes['functional'] = {
  type: 'functional',
  title: 'Functional',
  description: 'Functional cookies',
  cookies: [],
  optionalCookiesList: ['functional_cookie'],
  optionalMatchCookiesList: ['functional.*']
};

const analyticalCookie: CookieTypes['analytical'] = {
  type: 'analytical',
  title: 'Analytical',
  description: 'Analytical cookies',
  cookies: [],
  optionalCookiesList: ['analytics_cookie'],
  optionalMatchCookiesList: ['analytics.*']
};

const cookieTypes: CookieTypes = {
  functional: functionalCookie,
  analytical: analyticalCookie
};

describe('cookie-management/utils/removeOptionalCookies', () => {
  const mockRemoveCookie = removeCookie as jest.MockedFunction<
    typeof removeCookie
  >;

  beforeEach(() => {
    jest.clearAllMocks();
    Object.defineProperty(document, 'cookie', {
      value:
        'test_cookie=value; analytics_cookie=value; functional_cookie=value',
      writable: true
    });
  });

  it('should remove optional cookies for functional type', () => {
    removeOptionalCookies('functional', {
      functional: functionalCookie
    });

    expect(mockRemoveCookie).toHaveBeenCalledWith('functional_cookie');
    expect(mockRemoveCookie).toHaveBeenCalledWith('functional_cookie', {
      path: '/',
      domain: '.example.com'
    });
  });

  it('should remove optional cookies for analytical type', () => {
    removeOptionalCookies('analytical', {
      analytical: analyticalCookie
    });

    expect(mockRemoveCookie).toHaveBeenCalledWith('analytics_cookie');
    expect(mockRemoveCookie).toHaveBeenCalledWith('analytics_cookie', {
      path: '/',
      domain: '.example.com'
    });
  });

  it('should handle multiple cookie types', () => {
    removeOptionalCookies('functional,analytical', cookieTypes);

    expect(mockRemoveCookie).toHaveBeenCalledWith('functional_cookie');
    expect(mockRemoveCookie).toHaveBeenCalledWith('analytics_cookie');
  });

  it('should filter out necessary type from cookie management types', () => {
    removeOptionalCookies('necessary,functional', cookieTypes);

    expect(mockRemoveCookie).toHaveBeenCalledWith('functional_cookie');
    expect(mockRemoveCookie).not.toHaveBeenCalledWith('necessary_cookie');
  });

  it('should handle empty cookie management type', () => {
    removeOptionalCookies('', {});

    expect(mockRemoveCookie).not.toHaveBeenCalled();
  });
});
