import { LoginButton as CoreLoginButton } from '@namespace/auth';

import styles from './index.module.css';

const LoginButton = () => (
  <CoreLoginButton
    actionType="color3"
    buttonSize="l"
    intent="quaternary"
    className={styles.loginButton}
  />
);

export default LoginButton;
