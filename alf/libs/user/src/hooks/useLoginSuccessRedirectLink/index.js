import { useContext } from 'react';
import { matchPath } from 'react-router';
import { isEmpty, isUndefined } from 'lodash-es';
import { SiteSettingsContext, useGeneralRoutes } from '@namespace/cms';
import {
  getSessionStorageValue,
  SESSION_STORAGE_KEYS
} from '@namespace/helpers';
import { useMatchPath, useSearchParams } from '@namespace/router';

export const useLoginSuccessRedirectLink = ({ isFastLogin = false } = {}) => {
  const { redirectUrl, highlightSeparately } = useSearchParams();
  const {
    forgotPassword,
    register,
    home = '',
    confirmEmailChange,
    login
  } = useGeneralRoutes();
  const [settings] = useContext(SiteSettingsContext);
  const { responsibleGambling = {} } = settings || {};
  const { realityCheckPageUrl = '' } = responsibleGambling;

  const redirectRoute = highlightSeparately
    ? `${redirectUrl}&highlightSeparately=${highlightSeparately}`
    : redirectUrl;
  const prevPathname = getSessionStorageValue(
    SESSION_STORAGE_KEYS.PREV_PATHNAME,
    ''
  );
  const sessionRedirectURL = getSessionStorageValue(
    SESSION_STORAGE_KEYS.REDIRECT_URL
  );

  const prevPathIsNotPathname = isEmpty(
    useMatchPath([prevPathname], {
      isReturnFullMatch: true
    })
  );
  const prevPathIsNotForgotPasswordPage = !matchPath(
    { path: prevPathname },
    forgotPassword
  );
  const prevPathIsNotRegisterPage = !matchPath(
    { path: prevPathname },
    register
  );
  const prevPathIsNotRealityCheckPage = !matchPath(
    { path: prevPathname },
    realityCheckPageUrl
  );

  const prevPathIsNotLoginPage = !isUndefined(login)
    ? !matchPath({ path: prevPathname }, login)
    : true;

  const prevPathIsNotConfirmEmailChangePage = !isUndefined(confirmEmailChange)
    ? !matchPath({ path: confirmEmailChange, end: false }, prevPathname)
    : true;

  return (
    sessionRedirectURL ||
    redirectRoute ||
    (!isFastLogin &&
      (prevPathIsNotPathname &&
      prevPathIsNotForgotPasswordPage &&
      prevPathIsNotRegisterPage &&
      prevPathIsNotConfirmEmailChangePage &&
      prevPathIsNotLoginPage &&
      prevPathIsNotRealityCheckPage &&
      prevPathname
        ? prevPathname
        : home))
  );
};
