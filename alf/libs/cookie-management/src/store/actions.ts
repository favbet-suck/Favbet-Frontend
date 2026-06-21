import {
  COOKIES_KEYS,
  getCookie,
  LOCAL_STORAGE_KEYS,
  removeCookie,
  setCookie,
  setLocalStorageValue
} from '@namespace/helpers';
import { type BaseStore, makeActions } from '@namespace/helpers-store';
import {
  CookieManagementState,
  CookieManagementType,
  CookieTypes
} from '../types';
import { getRootDomain } from '../utils/getRootDomain';
import { removeOptionalCookies } from '../utils/removeOptionalCookies';
import { useCookieManagementStore } from './store';

export const actionsCreator = ({
  setState
}: BaseStore<CookieManagementState>) => ({
  SET_COOKIE_MANAGEMENT_TYPE: (
    cookieManagementType: CookieManagementType,
    lang?: string | null
  ) => {
    if (lang) {
      setCookie(COOKIES_KEYS.LANGUAGE, lang, { expires: 365 });
    }

    const fbpCookieName = '_fbp';

    if (getCookie(fbpCookieName)) {
      removeCookie(fbpCookieName);
      removeCookie(fbpCookieName, { path: '/', domain: getRootDomain() });
    }

    setLocalStorageValue(
      LOCAL_STORAGE_KEYS.COOKIE_MANAGEMENT_TYPE,
      cookieManagementType
    );

    setState({
      cookieManagementType,
      customizeCookie: false
    });
  },
  UPDATE_COOKIE_MANAGEMENT_TYPE: (
    cookieManagementType: CookieManagementType | null,
    cookieTypes: CookieTypes
  ) => {
    if (cookieManagementType) {
      removeOptionalCookies(cookieManagementType, cookieTypes);

      setLocalStorageValue(LOCAL_STORAGE_KEYS.COOKIE_MANAGEMENT_TYPE, null);
      setLocalStorageValue(
        LOCAL_STORAGE_KEYS.PREV_COOKIE_MANAGEMENT_TYPE,
        cookieManagementType
      );
    }

    setState({
      showCookieManagementOnCookieDeclarationPage: true,
      ...(cookieManagementType && {
        cookieManagementType: null,
        prevCookieManagementType: cookieManagementType
      })
    });
  },
  SET_SHOW_DECLARATION: (show: boolean) => {
    setState({
      showCookieManagementOnCookieDeclarationPage: show
    });
  },
  SET_CUSTOMIZE_COOKIE: (customize: boolean) => {
    setState({
      customizeCookie: customize
    });
  }
});

export const cookieManagementActions = makeActions(
  actionsCreator,
  useCookieManagementStore
);
