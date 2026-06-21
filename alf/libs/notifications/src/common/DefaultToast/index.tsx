import clsx from 'clsx';
import { AlertNotification, type AlertNotificationProps } from '@alf/uikit';
import { useGetThemeConfig, useThemeComponents } from '@namespace/themes';

import styles from './index.module.css';

type DefaultToastProps = AlertNotificationProps & {
  isShortToast?: boolean;
  notificationProps: {
    message?: string;
  };
};

const DefaultToast = (props: DefaultToastProps) => {
  const { isShortToast = false, notificationProps, ...rest } = props;
  const { message } = notificationProps;
  const { DefaultToast: PartnerDefaultToast } = useThemeComponents();
  const { className = '' } = useGetThemeConfig('DefaultToast');

  if (PartnerDefaultToast) {
    return <PartnerDefaultToast {...props} />;
  }

  return (
    <AlertNotification
      message={message}
      classNames={{
        messageClassName: clsx([
          styles.fixed,
          isShortToast && styles.toast,
          className
        ])
      }}
      {...rest}
    />
  );
};

export default DefaultToast;
