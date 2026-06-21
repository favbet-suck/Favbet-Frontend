import clsx from 'clsx';
import { useGeneralRoutes } from '@namespace/cms';
import { MODAL_QUERY_PARAMETER_NAME } from '@namespace/helpers';
import { LocalizedLink, useLocation } from '@namespace/i18n';
import { useSearchParams } from '@namespace/router';

import styles from './index.module.css';

export const ForgotPassword = ({
  linkText = '',
  className = '',
  actionType = 'color3'
}) => {
  const { pathname } = useLocation();
  const { popup } = useSearchParams();
  const { forgotPassword } = useGeneralRoutes();

  return (
    <LocalizedLink
      actionType={actionType}
      name="forgotPasswordButton"
      to={`${pathname}?${new URLSearchParams({
        [MODAL_QUERY_PARAMETER_NAME]: forgotPassword,
        ...(popup === 'profile-menu' ? { popup: 'profile-menu' } : {})
      })}`}
      className={clsx(className, styles.link)}
      data-role="login-page-forgot-password-btn"
    >
      {linkText}
    </LocalizedLink>
  );
};
