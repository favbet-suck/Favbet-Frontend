import { AText, Box, Button } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useGeneralRoutes } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import { useHistory } from '@namespace/router';
import { useUserInfoLoaded, useUserStore } from '@namespace/user/src/store';
import { Icon } from '../../../../../libs/icons2/src';
import { Countdown } from './components/Countdown';
import { useAfterRegistrationPopup } from './hooks/useAfterRegistrationPopup';

import styles from './index.module.css';

const PopupContent = () => {
  const { t } = useI18n();
  const { push } = useHistory();
  const { deposit } = useGeneralRoutes();
  const userId = useUserStore('id');

  const { isVisible, onCloseHandler, countdownTime } =
    useAfterRegistrationPopup(true);

  const onCloseButtonClickHandler = () => {
    logAction(LOG_ACTIONS.AFTER_REGISTRATION_BONUS_POPUP_CLOSE, {
      userId,
      status: 'close'
    });
    onCloseHandler();
  };

  const onDepositButtonClickHandler = () => {
    push(deposit);
  };

  const onCountdownEndHandler = () => {
    logAction(LOG_ACTIONS.AFTER_REGISTRATION_BONUS_POPUP_CLOSE, {
      userId,
      status: 'timeout',
      duration: countdownTime
    });
    onCloseHandler();
  };

  if (!isVisible) {
    return null;
  }

  return (
    <Box className={styles.wrapper}>
      <img
        src="/minio/claps/others/gambler.png"
        className={styles.background}
        alt="gambler"
      />
      <Box className={styles.header}>
        <AText breed="R" size="l" transform="uppercase" typeface="secondary">
          {t('register.bonuspopup.header')}
        </AText>
        <Box className={styles.close} onClick={onCloseButtonClickHandler}>
          <Icon name="icons/general/action/close" size="xs" />
        </Box>
      </Box>
      <Box className={styles.content}>
        <Box className={styles.bonus}>
          <AText
            breed="B"
            size="4xl"
            className={styles.bonusValue}
            typeface="secondaryExtra"
          >
            {t('register.bonuspopup.bonus-text.1')}
          </AText>
          <AText
            breed="B"
            size="4xl"
            className={styles.bonusText}
            typeface="secondaryExtra"
          >
            {t('register.bonuspopup.bonus-text.2')}
          </AText>
        </Box>
        <AText
          breed="B"
          size="4xl"
          className={styles.bonusSecondaryText}
          typeface="secondaryExtra"
        >
          {t('register.bonuspopup.bonus-text.3')}
        </AText>
      </Box>
      <Box className={styles.footer}>
        {countdownTime && (
          <Countdown
            countdownTime={countdownTime}
            onCountdownEnd={onCountdownEndHandler}
          />
        )}
        <Button
          size="l"
          className={styles.depositButton}
          onClick={onDepositButtonClickHandler}
        >
          {t('register.bonuspopup.deposit')}
        </Button>
      </Box>
    </Box>
  );
};

export const AfterRegistrationPopup = () => {
  const { isLoggedIn, userInfoLoaded } = useUserInfoLoaded();

  if (userInfoLoaded && isLoggedIn) {
    return <PopupContent />;
  }

  return null;
};
