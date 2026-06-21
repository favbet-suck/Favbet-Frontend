import { AText, Box } from '@alf/uikit';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useGeneralRoutes, useOtherSettings } from '@namespace/cms';
import { useCountdown, useRegistrationBonusTimer } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useHistory, useMatchPaths } from '@namespace/router';
import { useUserStore } from '@namespace/user/src/store';

import styles from './index.module.css';

const routesWithDisabledBonusTimer = [
  '/personal-office/balance/deposit',
  '/:casinoType/show-game/:provider/:gameName/'
];

const HeaderBonusTimer = () => {
  const { deposit } = useGeneralRoutes();
  const { push } = useHistory();
  const {
    showBonusTimerInHeader = false,
    bonusesAfterRegistrationConfig = {}
  } = useOtherSettings();
  const { bonusDuration } = bonusesAfterRegistrationConfig;
  const { f } = useI18n();
  const registrationDate = useUserStore('registrationDate');

  const time = useRegistrationBonusTimer(registrationDate, f, {
    seconds: bonusDuration
  });

  const { minutes, seconds, isCompleted } = useCountdown(time);

  const isPathAllowedToShowNotification = !useMatchPaths(
    routesWithDisabledBonusTimer,
    {
      end: false
    }
  );

  const onClick = () => {
    logAction(LOG_ACTIONS.REGISTRATION_BONUS_TIMER_CLICK);
    push(deposit);
  };

  // sometimes "00:00" flashes on page load
  const shouldHideTimer = !isCompleted && minutes === '00' && seconds === '00';

  if (
    !showBonusTimerInHeader ||
    isCompleted ||
    !isPathAllowedToShowNotification ||
    shouldHideTimer
  ) {
    return null;
  }

  return (
    <Box className={styles.wrapper} onClick={onClick} align="center" gap="s">
      <img
        src="/images/welcomeBonusPopup/bonus-timer.png"
        alt="bonus-timer"
        className={styles.bonusTimerImage}
      />
      <Box>
        <AText
          size="m"
          breed="B"
          color="txt_color_1"
          className={styles.timerText}
        >
          {`${minutes}:${seconds}`}
        </AText>
      </Box>
    </Box>
  );
};

export default HeaderBonusTimer;
