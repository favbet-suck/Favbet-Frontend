import {
  getSessionStorageValue,
  removeSessionStorageItem,
  SESSION_STORAGE_KEYS
} from '@namespace/helpers';

export const clearRedirectAction = (): string => {
  const redirectURL = getSessionStorageValue(
    SESSION_STORAGE_KEYS.REDIRECT_URL,
    ''
  );

  if (redirectURL) {
    removeSessionStorageItem(SESSION_STORAGE_KEYS.REDIRECT_URL);
  }

  return redirectURL;
};
