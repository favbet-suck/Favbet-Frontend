import { LoginButton as CoreLoginButton } from '@namespace/auth';
import { useDeviceStore } from '@namespace/device';

import styles from './index.module.css';

const LoginButton = () => {
  const { isDesktop } = useDeviceStore();

  return (
    <CoreLoginButton
      actionType="color3"
      buttonSize={isDesktop ? 'xl' : 'l'}
      className={styles.loginButton}
    />
  );
};

export default LoginButton;
