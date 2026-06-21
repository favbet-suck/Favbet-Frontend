import { LoginButton as CoreLoginButton } from '@namespace/auth';

import styles from './index.module.css';

const LoginButton = () => (
  <CoreLoginButton actionType="color1" className={styles.loginButton} />
);

export default LoginButton;
