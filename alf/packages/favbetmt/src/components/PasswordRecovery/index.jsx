import { Box } from '@alf/uikit';
import { PasswordRecovery as CorePasswordRecovery } from '@namespace/auth';
import { passwordRecoveryStepsMap } from './steps/passwordRecoveryStepsMap';

import styles from './index.module.css';

const PasswordRecovery = ({ id }) => (
  <Box direction="column" className={styles.wrapper}>
    <CorePasswordRecovery
      id={id}
      isHeader={false}
      className={styles.wrapper}
      showCloseSection={true}
      showSupportSection={false}
      componentsMap={passwordRecoveryStepsMap}
    />
  </Box>
);

export default PasswordRecovery;
