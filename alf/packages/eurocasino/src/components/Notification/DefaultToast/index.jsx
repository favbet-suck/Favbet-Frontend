import clsx from 'clsx';
import { AlertNotification } from '@alf/uikit';

import styles from './index.module.css';

const DefaultToast = (props) => {
  const { internalClassNames, notificationProps, ...rest } = props || {};
  const { message } = notificationProps;

  return (
    <AlertNotification
      classNames={{
        messageClassName: clsx([
          styles.floatingRight,
          internalClassNames?.floatingRight
        ]),
        textClassName: styles.content,
        typeIcon: styles.icon
      }}
      iconSize="m"
      crossIconSize="s"
      closeIconColor="btn_close_light_color"
      message={message}
      {...rest}
    />
  );
};

export default DefaultToast;
