import { type FC, type ReactNode, type RefObject, useRef } from 'react';
import { Icon } from '@namespace/icons2';
import { useOnClickOutside } from '../../hooks/useOnClickOutside';
import { AText } from '../AText';
import { Box } from '../Box';
import { Button } from '../Button';

import styles from './index.module.css';

interface ConfirmPopupProps {
  onClose: () => void;
  onAccept: () => void;
  onDecline: () => void;
  message?: string | ReactNode;
  acceptLabel?: string;
  declineLabel?: string;
  title?: string;
  contentRef?: RefObject<HTMLDivElement>;
}

export const ConfirmPopup: FC<ConfirmPopupProps> = ({
  onClose,
  onAccept,
  onDecline,
  message,
  acceptLabel,
  declineLabel,
  title,
  contentRef
}) => {
  const ref = useRef<HTMLDivElement>(null);
  useOnClickOutside(onClose, ref);
  return (
    <Box
      direction="column"
      className={styles.wrapper}
      ref={ref}
      gap="s"
      justify="center"
      padding="mxxs"
    >
      <Box justify="between" direction="row" gap="s" ref={contentRef}>
        <Box direction="column" gap="xs">
          {title && (
            <AText breed="B" size="m" color="notification_txt_color_1">
              {title}
            </AText>
          )}
          {typeof message === 'string' ? <AText>{message}</AText> : message}
        </Box>
        {onClose && (
          <Icon
            size="s"
            name="icons/general/action/close"
            onClick={onClose}
            className={styles.icon}
          />
        )}
      </Box>
      {acceptLabel && (
        <Button onClick={onAccept} intent="secondary" actionType="color3">
          {acceptLabel}
        </Button>
      )}
      {declineLabel && (
        <Button onClick={onDecline} intent="quaternary" actionType="color3">
          {declineLabel}
        </Button>
      )}
    </Box>
  );
};
