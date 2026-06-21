import { SendCodeToEmail as CoreSendCodeToEmail } from '@namespace/auth';
import { useDeviceStore } from '@namespace/device';

import styles from './index.module.css';

const SendCodeToEmail = (props) => {
  const { isDesktop } = useDeviceStore();
  return (
    <CoreSendCodeToEmail
      enterMailStyle={{
        captchaClassName: styles.captchaClassName,
        labelClassName: styles.labelClassName,
        infoMessageWrapperClassName: styles.infoMessageWrapperClassName
      }}
      recoveryInputSize="m"
      submitButtonSize={isDesktop ? 'l' : 'xl'}
      cancelButtonSize={isDesktop ? 'l' : 'xl'}
      cancelButtonActionType="color2"
      cancelButtonIntent="primary"
      fullWidth={true}
      allowClean={false}
      {...props}
    />
  );
};

export default SendCodeToEmail;
