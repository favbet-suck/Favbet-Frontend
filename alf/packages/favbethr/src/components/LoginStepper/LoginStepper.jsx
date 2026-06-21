import { Box } from '@alf/uikit';
import { LoginStepper as CoreLoginStepper } from '@namespace/auth';
import { loginStepsMap } from './steps/loginStepsMap';

import styles from './index.module.css';

const LoginStepper = ({ id }) => (
  <Box direction="column" className={styles.wrapper}>
    <CoreLoginStepper id={id} componentsMap={loginStepsMap} />
  </Box>
);

export default LoginStepper;
