import clsx from 'clsx';
import { AText, Box, Button, Notification } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useIsNavMenuVisible } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { useBetSlipVisible } from '@namespace/notifications';

import styles from './index.module.css';

export const NotVerifiedStatusNotification = ({ link, onClose = () => {} }) => {
  const { t } = useI18n();
  const { isDesktop } = useDeviceStore();
  const isBetSlipVisible = useBetSlipVisible();
  const navMenuVisible = useIsNavMenuVisible();
  const { isShowFSTextForVerification = false } = useOtherSettings();

  const message = (
    <Box align="center" justify="center">
      <Box
        className={styles.container}
        direction={isDesktop ? 'row' : 'column'}
        align="center"
        justify="center"
      >
        {isShowFSTextForVerification ? (
          <Box className={clsx([styles.message, styles.fsBonus])}>
            <AText
              breed="B"
              color="notification_txt_color_1"
              size="l"
              align="center"
            >
              {t('unverifieduser.notification.freespinbonus1')}
              <AText breed="B" color="txt_color_5" size="l">
                {t('unverifieduser.notification.freespinbonus.FSamount')}
              </AText>
              <AText breed="B" color="notification_txt_color_1" size="l">
                {t('unverifieduser.notification.freespinbonus2')}
              </AText>
            </AText>
          </Box>
        ) : (
          <AText
            color="notification_txt_color_1"
            size="l"
            align="center"
            className={styles.message}
          >
            {t('unverifiedUser.notification.info')}
          </AText>
        )}
        <Button
          component={LocalizedLink}
          onClick={onClose}
          size="s"
          intent="secondary"
          actionType="color4"
          className={styles.button}
          to={link}
        >
          {t('unverifiedUser.notification.button')}
        </Button>
      </Box>
    </Box>
  );

  return (
    <Notification
      onClose={onClose}
      message={message}
      className={clsx([
        styles.general,
        !isDesktop && styles.mobileNotification,
        isBetSlipVisible && styles.withBetslip,
        navMenuVisible && styles.navMenuEnabled
      ])}
      isMobileView={!isDesktop}
    />
  );
};
