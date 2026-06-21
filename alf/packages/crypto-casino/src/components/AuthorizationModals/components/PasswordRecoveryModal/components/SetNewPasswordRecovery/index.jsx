import { SetNewPasswordRecovery as CoreSetNewPasswordRecovery } from '@namespace/auth';
import { useDeviceStore } from '@namespace/device';

import styles from './index.module.css';

const SetNewPasswordRecovery = (props) => {
  const { isDesktop } = useDeviceStore();
  return (
    <CoreSetNewPasswordRecovery
      stepWrapperClassName={styles.stepWrapperClassName}
      newPasswordButtonSize={isDesktop ? 'l' : 'xl'}
      newPasswordInputSize="m"
      passIconSize="s"
      cancelButtonSize={isDesktop ? 'l' : 'xl'}
      cancelButtonActionType="color2"
      cancelButtonIntent="primary"
      fullWidth={true}
      submitButtonTitle="passwordrecovery.savenewpassword"
      {...props}
    />
  );
};

export default SetNewPasswordRecovery;
