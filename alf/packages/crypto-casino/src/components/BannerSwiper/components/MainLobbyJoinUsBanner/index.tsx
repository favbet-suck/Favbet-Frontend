import clsx from 'clsx';
import { AText, Box, Button } from '@alf/uikit';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { LocalizedLink, useI18n } from '@namespace/i18n';
import { Image } from '@namespace/icons2';
import { useUserInfoLoaded } from '@namespace/user/src/store';
import { useDepositBonusConfigByGeo } from '../../../../hooks/useDepositBonusConfigByGeo';

import styles from './index.module.css';

export const MainLobbyJoinUsBanner = () => {
  const { isMobile } = useDeviceStore();
  const { register } = useGeneralRoutes();
  const { t } = useI18n();
  const { isLoggedIn, userInfoLoaded } = useUserInfoLoaded();
  const { authConfig = {} } = useOtherSettings();
  const depositBonusConfig = useDepositBonusConfigByGeo();

  const googleAuthConfig = authConfig?.platforms?.google || {};
  const facebookAuthConfig = authConfig?.platforms?.facebook || {};
  const telegramAuthConfig = authConfig?.platforms?.telegram || {};

  if (userInfoLoaded && isLoggedIn) {
    return null;
  }

  return (
    <Box className={styles.wrapper}>
      <img
        src={
          isMobile
            ? '/minio/banners/lobby-join-us-banner-mobile.png'
            : '/minio/banners/lobby-join-us-banner-desktop.png'
        }
        alt="lobby join us banner"
        className={styles.banner}
      />
      <Box className={styles.content}>
        <Box className={styles.contentText}>
          <Box>
            <AText
              color="txt_color_1"
              typeface="secondary"
              transform="uppercase"
              className={styles.headingText}
            >
              {t('lobby.joinusbanner.text.1')}{' '}
              <AText
                transform="uppercase"
                typeface="secondary"
                className={clsx(styles.headingText, styles.highlighted)}
              >
                {t('lobby.joinUsBanner.text.2')}
              </AText>
            </AText>
          </Box>
          <Box className={styles.bonus}>
            <AText
              className={clsx(styles.bonusText, styles.highlighted)}
              typeface="secondaryExtra"
            >
              {`${depositBonusConfig.amount} ${depositBonusConfig.currency}`}
            </AText>
            <AText className={styles.bonusText} typeface="secondaryExtra">
              &
            </AText>
            <AText
              className={clsx(styles.bonusText, styles.highlighted)}
              typeface="secondaryExtra"
            >
              {t('lobby.joinusbanner.text.3')}
            </AText>
          </Box>
        </Box>
        <Box className={styles.actions}>
          <Button
            className={styles.button}
            component={LocalizedLink}
            to={register}
            size="l"
          >
            {t('lobby.joinUsBanner.button')}
          </Button>
          {authConfig?.isAuthViaSocialsEnabled &&
            (googleAuthConfig.isEnabled || facebookAuthConfig.isEnabled) && (
              <>
                <Box className={styles.actionsSeparator} />
                <Box className={styles.socials}>
                  {googleAuthConfig.isEnabled && (
                    <LocalizedLink to={`${register}?forceSocialLogin=google`}>
                      <Image
                        name="general/support/google"
                        alt="google"
                        className={styles.socialIcon}
                      />
                    </LocalizedLink>
                  )}
                  {facebookAuthConfig.isEnabled && (
                    <LocalizedLink to={`${register}?forceSocialLogin=facebook`}>
                      <Image
                        name="general/support/facebook"
                        alt="facebook"
                        className={styles.socialIcon}
                      />
                    </LocalizedLink>
                  )}
                  {telegramAuthConfig.isEnabled && (
                    <LocalizedLink to={`${register}?forceSocialLogin=telegram`}>
                      <Image
                        name="general/support/telegram"
                        alt="telegram"
                        className={styles.socialIcon}
                      />
                    </LocalizedLink>
                  )}
                </Box>
              </>
            )}
        </Box>
      </Box>
    </Box>
  );
};
