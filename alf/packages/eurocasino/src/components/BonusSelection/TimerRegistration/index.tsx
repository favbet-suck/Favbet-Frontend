import { FC } from 'react';
import { AText, Box } from '@alf/uikit';
import { useCountdown, useRegistrationBonusTimer } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

type TimerRegistrationProps = {
  registrationDate?: string;
  duration?: number;
};

type CountdownResult = {
  hours: string;
  minutes: string;
  seconds: string;
};

const TimerRegistration: FC<TimerRegistrationProps> = ({
  registrationDate,
  duration
}) => {
  const { f, t } = useI18n();

  const time: number = useRegistrationBonusTimer(registrationDate, f, {
    seconds: duration
  });

  const { hours, minutes, seconds }: CountdownResult = useCountdown(time);

  return (
    <Box className={styles.wrapperRow}>
      <AText
        breed="BU"
        size="l"
        color="txt_color_1"
        className={styles.timerTitle}
      >
        {t('web.registration.bonuspopup.hurryup')}
      </AText>
      <Box align="center" className={styles.timerWrapper}>
        <Box direction="column" align="center" gap="xs">
          <AText
            breed="B"
            size="2xl"
            color="po_txt_color_2"
            className={styles.timerBackground}
          >
            {hours}
          </AText>
        </Box>
        <Box>
          <AText breed="B" size="2xl" color="po_txt_color_1">
            :
          </AText>
        </Box>
        <Box direction="column" align="center" gap="xs">
          <AText
            breed="B"
            size="2xl"
            color="po_txt_color_2"
            className={styles.timerBackground}
          >
            {minutes}
          </AText>
        </Box>
        <Box>
          <AText breed="B" size="2xl" color="po_txt_color_1">
            :
          </AText>
        </Box>
        <Box direction="column" align="center" gap="xs">
          <AText
            breed="B"
            size="2xl"
            color="po_txt_color_2"
            className={styles.timerBackground}
          >
            {seconds}
          </AText>
        </Box>
      </Box>
    </Box>
  );
};

export default TimerRegistration;
