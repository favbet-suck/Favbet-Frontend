import clsx from 'clsx';
import { useGeneralRoutes } from '@namespace/cms';
import {
  MODAL_QUERY_PARAMETER_NAME,
  useURLParamsPrefix
} from '@namespace/helpers';
import { LocalizedLink, useLocation } from '@namespace/i18n';
import { useIsAuthInModalOpened } from '@namespace/page-in-modal';
import { parseRedirectUrlParams, useURLParams } from '@namespace/router';

import styles from './index.module.css';

export const ForgotPassword = ({ linkText = '', className = '' }) => {
  const { pathname } = useLocation();
  const isAuthInModal = useIsAuthInModalOpened();
  const { forgotPassword, forgotPasswordPage } = useGeneralRoutes();
  const { popup, redirectUrl } = useURLParams();
  const paramsPrefix = useURLParamsPrefix();

  const { playMode } = parseRedirectUrlParams(redirectUrl);

  return (
    <LocalizedLink
      name="forgotPasswordButton"
      to={
        isAuthInModal || popup === 'profile-menu'
          ? `${pathname}${paramsPrefix}${new URLSearchParams({
              [MODAL_QUERY_PARAMETER_NAME]: forgotPassword,
              ...(popup === 'profile-menu' ? { popup: 'profile-menu' } : {}),
              ...(playMode ? { playMode } : {})
            })}`
          : forgotPasswordPage
      }
      replace={true}
      className={clsx(className, styles.link)}
      data-role="login-page-forgot-password-btn"
    >
      {linkText}
    </LocalizedLink>
  );
};
