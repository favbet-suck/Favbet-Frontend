import { useContext } from 'react';
import clsx from 'clsx';
import { AText, Box, Button, Notification } from '@alf/uikit';
import {
  SiteSettingsContext,
  useGeneralRoutes,
  useOtherSettings
} from '@namespace/cms';
import { useIsNavMenuVisible } from '@namespace/common';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import { useUserStore } from '@namespace/user/src/store';
import useBetSlipVisible from '../../hooks/useBetSlipVisible';

import styles from './index.module.css';

type UnverifiedUserToastProps = {
  onClose: () => void;
};

const UnverifiedUserToast = ({ onClose }: UnverifiedUserToastProps) => {
  const { t } = useI18n();
  const { profilePage, verificationDocuments } = useGeneralRoutes();
  const { isDesktop } = useDeviceStore();
  const isDefaultRegisteredUser = useUserStore('isDefaultRegisteredUser');
  const isBetSlipVisible = useBetSlipVisible();
  // @ts-expect-error: TODO: remove once typescript will be added SiteSettingsContext
  const [settings] = useContext(SiteSettingsContext);
  const {
    verificationToasts: { isCloseAfterLink = false } = {},
    isShowFSTextForVerification = false,
    isVerificationBeforeLimitFlow = false
  } = useOtherSettings();
  const openVerificationAfterFillingPersonalData =
    settings?.otherSettings?.openVerificationAfterFillingPersonalData;
  const navMenuVisible = useIsNavMenuVisible();

  const getPageLink = () => {
    if (openVerificationAfterFillingPersonalData) {
      if (isVerificationBeforeLimitFlow) {
        return profilePage;
      }
      return isDefaultRegisteredUser ? profilePage : verificationDocuments;
    }
    return profilePage;
  };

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
              <Box gap="xs" className={styles.iconFSBlock}>
                <Icon
                  name="icons/general/bonuses"
                  size="s"
                  color="txt_color_5"
                  className={styles.iconFS}
                />
                <AText breed="B" color="txt_color_5" size="l">
                  {t('unverifieduser.notification.freespinbonus.FSamount')}
                </AText>
              </Box>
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
          {...(isCloseAfterLink ? { onClick: onClose } : {})}
          component={LocalizedLink}
          to={getPageLink()}
          size="s"
          intent="secondary"
          actionType="color4"
          className={styles.button}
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
    />
  );
};

export default UnverifiedUserToast;
