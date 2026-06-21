import { useRef } from 'react';
import { AText, Box, Button, Overlay } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { useFixScroll } from '@namespace/common';
import { useI18n } from '@namespace/i18n';
import { Icon, Image } from '@namespace/icons2';
import { useHistory } from '@namespace/router';

import styles from './index.module.css';

type DepositOnGameLaunchNotificationProps = {
  onClose: () => void;
};

export const DepositOnGameLaunchNotification = ({
  onClose
}: DepositOnGameLaunchNotificationProps) => {
  const rootRef = useRef(null);
  const { t } = useI18n();
  const { push } = useHistory();
  const { deposit } = useGeneralRoutes();
  useFixScroll('DepositOnGameLaunchNotification', rootRef, true);

  const handleDepositClick = () => {
    logAction(LOG_ACTIONS.GAME_LAUNCH_DEPOSIT_POPUP_DEPOSIT_CLICK);
    push(deposit);
    onClose();
  };

  const handleClose = () => {
    logAction(LOG_ACTIONS.GAME_LAUNCH_DEPOSIT_POPUP_CLOSE_CLICK);
    onClose();
  };

  return (
    <Overlay
      classNames={{
        wrapperClass: styles.container
      }}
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
            onClick={handleClose}
          />
        </Box>

        <Image
          className={styles.walletImg}
          name="general/wallet"
          color="txt_color_5"
        />

        <AText size="m" breed="R" align="center" color="po_txt_color_1">
          {t('web.game.launch.depositpopup.text')}
        </AText>
        <Box justify="center" align="center">
          <Button
            className={styles.button}
            onClick={handleDepositClick}
            actionType="color1"
            size="l"
            intent="primary"
          >
            {t('web.game.launch.depositpopup.button')}
          </Button>
        </Box>
      </Box>
    </Overlay>
  );
};
