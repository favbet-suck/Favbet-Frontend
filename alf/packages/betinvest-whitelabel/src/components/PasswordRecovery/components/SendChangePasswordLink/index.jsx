import { SendCodeToEmail as CoreSendCodeToEmail } from '@namespace/auth';

import styles from './index.module.css';

const SendCodeToEmail = (props) => (
  <CoreSendCodeToEmail
    enterMailStyle={{
      captchaClassName: styles.captchaClassName,
      labelClassName: styles.labelClassName,
      infoMessageWrapperClassName: styles.infoMessageWrapperClassName
    }}
    recoveryInputSize="s"
    submitButtonSize="l"
    cancelButtonSize="l"
    cancelButtonActionType="color2"
    cancelButtonIntent="primary"
    fullWidth={true}
    allowClean={false}
    {...props}
  />
);

export default SendCodeToEmail;
