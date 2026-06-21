import { useEffect } from 'react';
import { AText, Box } from '@alf/uikit';
import { useCountdown } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

export const Countdown = ({
  countdownTime,
  onCountdownEnd
}: {
  countdownTime: number;
  onCountdownEnd: () => void;
}) => {
  const { t } = useI18n();

  const {
    isCompleted: isCountdownCompleted,
    minutes,
    seconds
  } = useCountdown(countdownTime);

  useEffect(() => {
    if (isCountdownCompleted) {
      onCountdownEnd();
    }
  }, [isCountdownCompleted, onCountdownEnd]);

  return (
    <Box className={styles.timeContainer}>
      <Box className={styles.time}>
        <Box className={styles.timeValue}>
          <AText breed="BU" size="l">
            {minutes}
          </AText>
        </Box>
        <AText breed="R" size="2xs" className={styles.timeText}>
          {t('register.bonuspopup.minutes')}
        </AText>
      </Box>
      <Box className={styles.time}>
        <Box className={styles.timeValue}>
          <AText breed="BU" size="l">
            {seconds}
          </AText>
        </Box>
        <AText breed="R" size="2xs" className={styles.timeText}>
          {t('register.bonuspopup.seconds')}
        </AText>
      </Box>
    </Box>
  );
};
