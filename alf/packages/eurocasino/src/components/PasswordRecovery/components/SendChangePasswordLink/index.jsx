import { SendCodeToEmail as CoreSendCodeToEmail } from '@namespace/auth';

import styles from './index.module.css';

const SendCodeToEmail = (props) => (
  <CoreSendCodeToEmail
    recoveryInputSize="s"
    noLabel={true}
    classNames={{
      wrapperClassName: styles.wrapperClassName
    }}
    enterMailStyle={{
      captchaClassName: styles.captchaClassName,
      labelClassName: styles.labelClassName,
      infoMessageWrapperClassName: styles.infoMessageWrapperClassName
    }}
    {...props}
  />
);

export default SendCodeToEmail;
