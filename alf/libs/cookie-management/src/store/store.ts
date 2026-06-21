import { getLocalStorageValue, LOCAL_STORAGE_KEYS } from '@namespace/helpers';
import { createHookStore, STORE_NAMES } from '@namespace/helpers-store';
import { CookieManagementState } from '../types';

const initialState: CookieManagementState = {
  cookieManagementType: getLocalStorageValue(
    LOCAL_STORAGE_KEYS.COOKIE_MANAGEMENT_TYPE
  ),
  prevCookieManagementType: getLocalStorageValue(
    LOCAL_STORAGE_KEYS.PREV_COOKIE_MANAGEMENT_TYPE
  ),
  showCookieManagementOnCookieDeclarationPage: false,
  customizeCookie: false
};

export const useCookieManagementStore = createHookStore(
  STORE_NAMES.COOKIE_MANAGEMENT,
  initialState
);
