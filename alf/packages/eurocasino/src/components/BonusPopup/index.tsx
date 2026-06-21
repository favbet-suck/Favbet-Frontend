import { useRef } from 'react';
import { AText, Box, Button, Overlay } from '@alf/uikit';
import { BS_BONUSES_NOTIFICATION_TYPES } from '@namespace/bonuses/src/constants';
import { useFixScroll } from '@namespace/common';
import { Icon, Image } from '@namespace/icons2';

import styles from './index.module.css';

type BonusPopupProps = {
  title?: string;
  subtitle?: string;
  acceptButtonText?: string;
  onAccept?: () => void;
  onClose?: () => void;
  type?: string;
};

const BonusPopup = ({
  title = '',
  subtitle = '',
  acceptButtonText = '',
  onAccept = () => {},
  onClose = () => {},
  type = ''
}: BonusPopupProps) => {
  const rootRef = useRef<HTMLElement>(null);

  useFixScroll('BonusPopup', rootRef, true);
  return (
    <Overlay
      classNames={{
        wrapperClass: styles.container
      }}
      onClick={onClose}
    >
      <Box
        ref={rootRef}
        className={styles.notificationContainer}
        direction="column"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.closeIcon}>
          <Icon
            size="l"
            name="icons/general/action/close"
            color="po_txt_color_1"
            onClick={onClose}
          />
        </div>
        {!title && (
          <Image
            className={styles.bonusImage}
            name="general/bonus-box"
            alt="bonus-box"
          />
        )}
        {title && (
          <AText
            size="2xl"
            breed="BU"
            color={
              type === BS_BONUSES_NOTIFICATION_TYPES.WAGERED
                ? 'accent_color_2'
                : 'po_txt_color_1'
            }
            align="center"
            className={styles.title}
          >
            {title}
          </AText>
        )}
        {subtitle && (
          <AText
            size="l"
            breed="B"
            align="center"
            color="po_txt_color_1"
            className={styles.subtitle}
          >
            {subtitle}
          </AText>
        )}
        <Box justify="center" align="center">
          <Button
            className={styles.button}
            onClick={onAccept}
            actionType="color1"
            size="l"
            intent="secondary"
          >
            {acceptButtonText}
          </Button>
        </Box>
      </Box>
    </Overlay>
  );
};

export default BonusPopup;
