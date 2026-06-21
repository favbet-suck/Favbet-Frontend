import { useRef } from 'react';
import { AText, Box, Button, Overlay } from '@alf/uikit';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useFixScroll } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { Icon, Image } from '@namespace/icons2';
import { useHistory } from '@namespace/router';

import styles from './index.module.css';

export const VerifiedStatusNotification = ({ onClose }) => {
  const rootRef = useRef();
  const { t } = useI18n();
  const { push } = useHistory();
  const { isDepositFreeRegistrationFlow = false } = useOtherSettings();
  const { deposit, responsibleGambling } = useGeneralRoutes();
  useFixScroll('DocumentVerificationPopup', rootRef, true);

  const onButtonClick = () => {
    push(isDepositFreeRegistrationFlow ? responsibleGambling : deposit);
    onClose();
  };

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
        <Box className={styles.closeIcon}>
          <Icon
            size="l"
            name="icons/general/action/close"
            color="txt_color_4"
            onClick={onClose}
          />
        </Box>
        <Image
          className={styles.bonusImage}
          name="general/not_verified_dark"
          alt="bonus image"
        />

        <AText size="m" breed="R" align="center" color="po_txt_color_1">
          {t('verifiedUser.notification')}
        </AText>
        <Box justify="center" align="center">
          <Button
            className={styles.button}
            onClick={onButtonClick}
            actionType="color1"
            size="l"
            intent="primary"
          >
            {t('verifiedUser.notification.button')}
          </Button>
        </Box>
      </Box>
    </Overlay>
  );
};
