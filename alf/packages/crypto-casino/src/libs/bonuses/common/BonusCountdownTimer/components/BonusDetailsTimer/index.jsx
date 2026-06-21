import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useCountdown } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { TimerItem } from '../../../../../../components/common/PlainTimer/components/TimerItem';

import styles from './index.module.css';

export const BonusDetailsTimer = ({
  time,
  title,
  className,
  titlePosition = 'left'
}) => {
  const { days, hours, minutes, seconds } = useCountdown(time);
  const { t } = useI18n();

  const isTitleTop = titlePosition === 'top';

  return (
    <Box
      align={isTitleTop ? 'center' : 'end'}
      direction={isTitleTop ? 'column' : 'row'}
      justify="between"
      className={clsx(className, styles.countdownTimerWrapper)}
    >
      <AText
        breed="R"
        size="s"
        color="po_txt_color_1"
        className={clsx([isTitleTop && styles.titleTop])}
      >
        {title}
      </AText>
      <Box gap="xs" className={styles.timerWrapper}>
        <TimerItem
          time={days}
          title={t('web.personalOffice.bonuses.timer.days')}
        />
        <TimerItem
          time={hours}
          title={t('web.personalOffice.bonuses.timer.hours')}
        />
        <TimerItem
          time={minutes}
          title={t('web.personalOffice.bonuses.timer.minutes')}
        />
        <TimerItem
          time={seconds}
          title={t('web.personalOffice.bonuses.timer.seconds')}
        />
      </Box>
    </Box>
  );
};
