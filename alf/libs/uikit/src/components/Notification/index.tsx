import { FC, ReactElement } from 'react';
import clsx from 'clsx';
import { Icon } from '@namespace/icons2';
import { AText } from '../AText';
import { Box } from '../Box';
import { Button } from '../Button';

import styles from './index.module.css';

interface NotificationProps {
  message: string | ReactElement;
  buttonLabel?: string;
  onClick?: () => void;
  onClose?: () => void;
  className?: string;
  'data-role'?: string;
  classNames?: {
    messageWrapperClassName?: string;
    messageClassName?: string;
    closeIconClassName?: string;
  };
}

export const Notification: FC<NotificationProps> = ({
  message,
  buttonLabel = '',
  onClick,
  onClose,
  className = '',
  'data-role': dataRole,
  classNames = {}
}) => {
  const { messageWrapperClassName, messageClassName, closeIconClassName } =
    classNames;
  return (
    <Box
      align="center"
      justify="center"
      className={clsx(styles.notification, className)}
      data-role={dataRole}
    >
      <Box align="center" className={messageWrapperClassName}>
        <AText
          breed="R"
          size="l"
          color="notification_txt_color_1"
          data-role={dataRole ? `${dataRole}-message` : ''}
          className={clsx(styles.message, messageClassName)}
        >
          {message}
        </AText>
        {buttonLabel && (
          <Button
            data-role={dataRole ? `${dataRole}-button` : ''}
            size="s"
            intent="secondary"
            actionType="color4"
            onClick={onClick}
            className={styles.button}
          >
            {buttonLabel}
          </Button>
        )}
      </Box>
      {onClose && (
        <Icon
          onClick={onClose}
          size="s"
          name="icons/general/action/close"
          data-role="notification-close"
          className={clsx(styles.closeIcon, closeIconClassName)}
        />
      )}
    </Box>
  );
};
