import clsx from 'clsx';
import { Button } from '@alf/uikit';
import { useGeneralRoutes } from '@namespace/cms';
import { LocalizedLink } from '@namespace/i18n';

import styles from './index.module.css';

const ForgotPassword = ({
  linkText = '',
  className = '',
  isRememberMeEnable = false,
  actionType = 'color3'
}) => {
  const { forgotPassword } = useGeneralRoutes();

  return (
    <Button
      intent="quaternary"
      actionType={actionType}
      size="m"
      fullWidth={true}
      component={LocalizedLink}
      name="forgotPasswordButton"
      to={forgotPassword}
      className={clsx(
        className,
        isRememberMeEnable ? styles.forgotPasswordWithRememberMe : ''
      )}
      data-role="login-page-forgot-password-btn"
    >
      {linkText}
    </Button>
  );
};

export default ForgotPassword;
