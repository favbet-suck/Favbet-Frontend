import { Box } from '@alf/uikit';
import { RegisterButton as CoreRegisterButton } from '@namespace/auth';
import { useDeviceStore } from '@namespace/device';

import styles from './index.module.css';

const RegisterButton = () => {
  const { isDesktop } = useDeviceStore();

  return (
    <Box className={styles.wrapper}>
      <CoreRegisterButton
        actionType="color1"
        buttonSize={isDesktop ? 'xl' : 'l'}
        className={styles.registerButton}
        buttonProps={{
          intent: 'primary',
          actionType: 'color1'
        }}
      />
    </Box>
  );
};

export default RegisterButton;
