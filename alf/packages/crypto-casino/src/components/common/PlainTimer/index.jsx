import clsx from 'clsx';
import { Box } from '@alf/uikit';
import { useCountdown } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { TimerItem } from './components/TimerItem';

import styles from './index.module.css';

const separator = <span className={styles.separator}>:</span>;

export const PlainTimer = ({ time, className }) => {
  const { days, hours, minutes, seconds } = useCountdown(time);
  const { t } = useI18n();

  return (
    <Box
      justify="center"
      className={clsx(styles.countdownTimerWrapper, className)}
    >
      <Box className={styles.timerItemsWrapper}>
        <TimerItem
          time={days}
          // TODO: refactor component to receive translation keys from props
          title={t('web.personalOffice.bonuses.card.timer.days')}
          enableSpaces={true}
          classNames={{
            wrapperClassName: styles.timerItemWrapper,
            timeClassName: styles.timerItemTime,
            titleClassName: styles.timerItemTitle
          }}
        />
        {separator}
        <TimerItem
          time={hours}
          title={t('web.personalOffice.bonuses.card.timer.hours')}
          enableSpaces={true}
          classNames={{
            wrapperClassName: styles.timerItemWrapper,
            timeClassName: styles.timerItemTime,
            titleClassName: styles.timerItemTitle
          }}
        />
        {separator}
        <TimerItem
          time={minutes}
          title={t('web.personalOffice.bonuses.card.timer.minutes')}
          enableSpaces={true}
          classNames={{
            wrapperClassName: styles.timerItemWrapper,
            timeClassName: styles.timerItemTime,
            titleClassName: styles.timerItemTitle
          }}
        />
        {separator}
        <TimerItem
          time={seconds}
          title={t('web.personalOffice.bonuses.card.timer.seconds')}
          enableSpaces={true}
          classNames={{
            wrapperClassName: styles.timerItemWrapper,
            timeClassName: styles.timerItemTime,
            titleClassName: styles.timerItemTitle
          }}
        />
      </Box>
    </Box>
  );
};
