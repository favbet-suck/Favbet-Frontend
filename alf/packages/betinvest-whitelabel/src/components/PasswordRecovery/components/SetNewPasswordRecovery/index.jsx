import { SetNewPasswordRecovery as CoreSetNewPasswordRecovery } from '@namespace/auth';

import styles from './index.module.css';

const SetNewPasswordRecovery = (props) => (
  <CoreSetNewPasswordRecovery
    stepWrapperClassName={styles.stepWrapperClassName}
    newPasswordButtonSize="l"
    newPasswordInputSize="s"
    cancelButtonSize="l"
    cancelButtonActionType="color2"
    cancelButtonIntent="primary"
    fullWidth={true}
    isNeedCancelButton={false}
    {...props}
  />
);

export default SetNewPasswordRecovery;
