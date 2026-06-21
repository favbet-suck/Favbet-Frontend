import {
  COOKIES_KEYS,
  LOCAL_STORAGE_KEYS,
  setCookie,
  setLocalStorageValue
} from '@namespace/helpers';
import type { BaseStore } from '@namespace/helpers-store';
import {
  CookieManagementState,
  CookieManagementType,
  CookieTypes
} from '../types';
import { getRootDomain } from '../utils/getRootDomain';
import { removeOptionalCookies } from '../utils/removeOptionalCookies';
import { actionsCreator } from './actions';

jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  COOKIES_KEYS: {
    LANGUAGE: 'language'
  },
  getCookie: jest.fn(),
  getLocalStorageValue: jest.fn(),
  LOCAL_STORAGE_KEYS: {
    COOKIE_MANAGEMENT_TYPE: 'cookieManagementType',
    PREV_COOKIE_MANAGEMENT_TYPE: 'prevCookieManagementType'
  },
  removeCookie: jest.fn(),
  setCookie: jest.fn(),
  setLocalStorageValue: jest.fn()
}));

jest.mock('../utils/getRootDomain', () => ({
  getRootDomain: jest.fn()
}));

jest.mock('../utils/removeOptionalCookies', () => ({
  removeOptionalCookies: jest.fn()
}));

const { COOKIE_MANAGEMENT_TYPE, PREV_COOKIE_MANAGEMENT_TYPE } =
  LOCAL_STORAGE_KEYS;

const mockSetState = jest.fn();
const actions = actionsCreator({
  setState: mockSetState
} as unknown as BaseStore<CookieManagementState>);

const cookieTypes: CookieTypes = {
  functional: {
    type: 'functional',
    title: 'Functional',
    description: 'Functional cookies',
    cookies: [],
    optionalCookiesList: ['functional_cookie'],
    optionalMatchCookiesList: ['functional.*']
  },
  analytical: {
    type: 'analytical',
    title: 'Analytical',
    description: 'Analytical cookies',
    cookies: [],
    optionalCookiesList: ['analytics_cookie'],
    optionalMatchCookiesList: ['analytics.*']
  }
};

describe('cookie-management/store/actions', () => {
  const mockSetCookie = setCookie as jest.MockedFunction<typeof setCookie>;
  const mockSetLocalStorageValue = setLocalStorageValue as jest.MockedFunction<
    typeof setLocalStorageValue
  >;
  const mockGetRootDomain = getRootDomain as jest.MockedFunction<
    typeof getRootDomain
  >;
  const mockRemoveOptionalCookies =
    removeOptionalCookies as jest.MockedFunction<typeof removeOptionalCookies>;

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('SET_COOKIE_MANAGEMENT_TYPE', () => {
    it('should set cookie management type with language', () => {
      const cookieManagementType: CookieManagementType = 'functional';
      const lang = 'en';

      mockGetRootDomain.mockReturnValue('.example.com');

      actions.SET_COOKIE_MANAGEMENT_TYPE(cookieManagementType, lang);

      expect(mockSetCookie).toHaveBeenCalledWith(COOKIES_KEYS.LANGUAGE, lang, {
        expires: 365
      });
      expect(mockSetLocalStorageValue).toHaveBeenCalledWith(
        COOKIE_MANAGEMENT_TYPE,
        cookieManagementType
      );
      expect(mockSetState).toHaveBeenCalledWith({
        cookieManagementType,
        customizeCookie: false
      });
    });

    it('should set cookie management type without language', () => {
      const cookieManagementType: CookieManagementType = 'analytical';

      mockGetRootDomain.mockReturnValue('.example.com');

      actions.SET_COOKIE_MANAGEMENT_TYPE(cookieManagementType);

      expect(mockSetCookie).not.toHaveBeenCalled();
      expect(mockSetLocalStorageValue).toHaveBeenCalledWith(
        COOKIE_MANAGEMENT_TYPE,
        cookieManagementType
      );
      expect(mockSetState).toHaveBeenCalledWith({
        cookieManagementType,
        customizeCookie: false
      });
    });
  });

  describe('UPDATE_COOKIE_MANAGEMENT_TYPE', () => {
    it('should update cookie management type and remove optional cookies', () => {
      const cookieManagementType: CookieManagementType = 'functional';

      actions.UPDATE_COOKIE_MANAGEMENT_TYPE(cookieManagementType, cookieTypes);

      expect(mockRemoveOptionalCookies).toHaveBeenCalledWith(
        cookieManagementType,
        cookieTypes
      );
      expect(mockSetLocalStorageValue).toHaveBeenCalledWith(
        COOKIE_MANAGEMENT_TYPE,
        null
      );
      expect(mockSetLocalStorageValue).toHaveBeenCalledWith(
        PREV_COOKIE_MANAGEMENT_TYPE,
        cookieManagementType
      );
      expect(mockSetState).toHaveBeenCalledWith({
        showCookieManagementOnCookieDeclarationPage: true,
        cookieManagementType: null,
        prevCookieManagementType: cookieManagementType
      });
    });

    it('should handle null cookie management type', () => {
      const cookieManagementType = null as unknown as CookieManagementType;

      actions.UPDATE_COOKIE_MANAGEMENT_TYPE(cookieManagementType, cookieTypes);

      expect(mockRemoveOptionalCookies).not.toHaveBeenCalled();
      expect(mockSetLocalStorageValue).not.toHaveBeenCalled();
      expect(mockSetState).toHaveBeenCalledWith({
        showCookieManagementOnCookieDeclarationPage: true
      });
    });
  });

  describe('SET_SHOW_DECLARATION', () => {
    it('should set show cookie management on cookie declaration page to true', () => {
      actions.SET_SHOW_DECLARATION(true);

      expect(mockSetState).toHaveBeenCalledWith({
        showCookieManagementOnCookieDeclarationPage: true
      });
    });

    it('should set show cookie management on cookie declaration page to false', () => {
      actions.SET_SHOW_DECLARATION(false);

      expect(mockSetState).toHaveBeenCalledWith({
        showCookieManagementOnCookieDeclarationPage: false
      });
    });
  });

  describe('SET_CUSTOMIZE_COOKIE', () => {
    it('should set customize cookie to true', () => {
      actions.SET_CUSTOMIZE_COOKIE(true);

      expect(mockSetState).toHaveBeenCalledWith({
        customizeCookie: true
      });
    });

    it('should set customize cookie to false', () => {
      actions.SET_CUSTOMIZE_COOKIE(false);

      expect(mockSetState).toHaveBeenCalledWith({
        customizeCookie: false
      });
    });
  });
});
