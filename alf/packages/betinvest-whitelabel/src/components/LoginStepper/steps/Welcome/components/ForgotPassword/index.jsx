import clsx from 'clsx';
import { useGeneralRoutes } from '@namespace/cms';
import { MODAL_QUERY_PARAMETER_NAME } from '@namespace/helpers';
import { LocalizedLink, useLocation } from '@namespace/i18n';
import { useIsAuthInModalOpened } from '@namespace/page-in-modal';
import { useSearchParams } from '@namespace/router';

import styles from './index.module.css';

export const ForgotPassword = ({
  linkText = '',
  className = '',
  actionType = 'color3'
}) => {
  const { pathname } = useLocation();
  const isAuthInModal = useIsAuthInModalOpened();
  const { forgotPassword, forgotPasswordPage } = useGeneralRoutes();
  const { popup } = useSearchParams();

  return (
    <LocalizedLink
      actionType={actionType}
      name="forgotPasswordButton"
      to={
        isAuthInModal || popup === 'profile-menu'
          ? `${pathname}?${new URLSearchParams({
              [MODAL_QUERY_PARAMETER_NAME]: forgotPassword,
              ...(popup === 'profile-menu' ? { popup: 'profile-menu' } : {})
            })}`
          : forgotPasswordPage
      }
      className={clsx(className, styles.link)}
      data-role="login-page-forgot-password-btn"
    >
      {linkText}
    </LocalizedLink>
  );
};
