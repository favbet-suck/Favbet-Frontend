import { Box } from '@alf/uikit';
import { Register as CoreRegister } from '@namespace/auth';
import { registerStepsMap } from './steps/registerStepsMap';

import styles from './index.module.css';

const Register = ({ id }) => (
  <Box direction="column" className={styles.wrapper}>
    <CoreRegister
      id={id}
      componentsMap={registerStepsMap}
      classNames={{
        stepperWrapperClassName: styles.stepperContainer,
        formClassName: styles.itemWrapper
      }}
    />
  </Box>
);

export default Register;
