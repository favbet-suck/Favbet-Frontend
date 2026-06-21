import { SendCodeToEmail as CoreSendCodeToEmail } from '@namespace/auth';

import styles from './index.module.css';

const SendCodeToEmail = (props) => (
  <CoreSendCodeToEmail
    enterMailStyle={{
      captchaClassName: styles.captchaClassName,
      labelClassName: styles.labelClassName
    }}
    {...props}
  />
);

export default SendCodeToEmail;
