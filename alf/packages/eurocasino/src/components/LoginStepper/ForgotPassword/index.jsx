import clsx from 'clsx';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink } from '@namespace/i18n';

import styles from './index.module.css';

export const ForgotPassword = ({ linkText = '', className = '' }) => {
  const { forgotPassword } = useGeneralRoutes();

  return (
    <LocalizedLink
      name="forgotPasswordButton"
      to={forgotPassword}
      className={clsx(className, styles.link)}
      data-role="login-page-forgot-password-btn"
    >
      {linkText}
    </LocalizedLink>
  );
};
