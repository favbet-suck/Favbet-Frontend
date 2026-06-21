import clsx from 'clsx';
import { AlertNotification } from '@alf/uikit';

import styles from './index.module.css';

const DefaultToast = (props) => {
  const { internalClassNames, ...rest } = props || {};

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
      iconSize="l"
      crossIconSize="l"
      closeIconColor="btn_close_light_color"
      {...rest}
    />
  );
};

export default DefaultToast;
