import { Box } from '@alf/uikit';
import { RegisterButton as CoreRegisterButton } from '@namespace/auth';
import { useOtherSettings } from '@namespace/cms';
import { useUserInfoLoaded } from '@namespace/user/src/store';

import styles from './index.module.css';

const RegisterButton = () => {
  const { isNeedAnimationRegBtn = false } = useOtherSettings();
  const { userInfoLoaded } = useUserInfoLoaded();

  return (
    <Box className={styles.wrapper}>
      {/* we need the "userInfoLoaded" variable there, otherwise the button animation will break (most often in the Safari browser) */}
      {isNeedAnimationRegBtn && userInfoLoaded && (
        <Box className={styles.animationBtn} />
      )}
      <CoreRegisterButton
        actionType="color1"
        buttonSize="l"
        className={styles.registerButton}
      />
    </Box>
  );
};

export default RegisterButton;
