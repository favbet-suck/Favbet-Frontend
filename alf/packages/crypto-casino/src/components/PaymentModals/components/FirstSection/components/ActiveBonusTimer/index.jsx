import { memo, useState } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useOtherSettings } from '@namespace/cms';
import { useInterval } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { useUserStore } from '@namespace/user/src/store';
import { defaultDropdownBonusItem } from '../../../../../BonusSelector/components/BonusesDropDownSelector/constants';
import { Timer } from './components/Timer';

import bonusStyles from '../../../../../BonusSelector/components/BonusesDropDownSelector/index.module.css';
import styles from './index.module.css';

export const ActiveBonusTimer = memo(() => {
  const { t, f } = useI18n();

  const { registrationDate, countOfSuccessfulDeposits } = useUserStore([
    'registrationDate',
    'countOfSuccessfulDeposits'
  ]);
  const { depositBonusActiveDays } = useOtherSettings();

  const registrationDateUnix = new Date(registrationDate).getTime();
  const endDateUnix =
    registrationDateUnix + depositBonusActiveDays * 24 * 60 * 60 * 1000;

  const timeLeft = endDateUnix - f.getDateTime().toMillis();

  const [isTimerExpired, setIsTimerExpired] = useState(() => timeLeft <= 0);

  useInterval(
    () => {
      const currentTime = f.getDateTime().toMillis();
      if (currentTime >= endDateUnix) {
        setIsTimerExpired(true);
      }
    },
    isTimerExpired ? null : 1000
  );

  if (
    isTimerExpired ||
    !registrationDate ||
    Boolean(countOfSuccessfulDeposits)
  ) {
    return null;
  }

  return (
    <Box className={clsx(styles.wrapper, bonusStyles.bonusWrapper)}>
      <Box
        padding="s"
        className={clsx(
          bonusStyles.bonusSelectorItem,
          styles.bonusSelectorItemWrapper
        )}
      >
        <img
          src={defaultDropdownBonusItem.icon}
          alt="bonus-placeholder"
          className={bonusStyles.bonusImage}
        />
        <Box direction="column" flex="1" gap="xxs">
          <AText
            breed="BU"
            size="l"
            color="input_txt"
            className={styles.itemTitle}
          >
            {t('web.paymentspopup.bonustimer.bonustitle')}
          </AText>
          <Timer t={t} timeLeft={timeLeft} />
        </Box>
      </Box>
    </Box>
  );
});

ActiveBonusTimer.displayName = 'ActiveBonusTimer';
