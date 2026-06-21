import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink } from '@namespace/i18n';

import styles from './index.module.css';

const ForgotPassword = ({ linkText = '', className = '' }) => {
  const { forgotPassword } = useGeneralRoutes();

  return (
    <LocalizedLink
      to={forgotPassword}
      className={`${styles.forgotPassword} ${className}`}
    >
      {linkText}
    </LocalizedLink>
  );
};

export default ForgotPassword;
