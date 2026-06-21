import { FC } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useCountdown } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';

import styles from './index.module.css';

type BonusCountdownTimerType = {
  time: number;
  title: string;
  className?: string;
  titlePosition?: string;
};

export const BonusCountdownTimer: FC<BonusCountdownTimerType> = ({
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
      className={className}
    >
      <AText
        breed="R"
        size="s"
        color="po_txt_color_1"
        className={clsx([styles.title, isTitleTop && styles.titleTop])}
      >
        {title}
      </AText>
      <Box>
        <Box align="center" direction="column" className={styles.dataItem}>
          <AText
            className={styles.dataItemTime}
            color="po_txt_color_2"
            align="center"
            breed="BU"
            size="l"
          >
            {days}
          </AText>
          <AText breed="R" size="2xs" color="po_txt_color_1">
            {t('web.personaloffice.bonuses.timer.days')}
          </AText>
        </Box>
        <Box align="center" direction="column" className={styles.dataItem}>
          <AText
            className={styles.dataItemTime}
            color="po_txt_color_2"
            align="center"
            breed="BU"
            size="l"
          >
            {hours}
          </AText>
          <AText breed="R" size="2xs" color="po_txt_color_1">
            {t('web.personaloffice.bonuses.timer.hours')}
          </AText>
        </Box>
        <Box align="center" direction="column" className={styles.dataItem}>
          <AText
            className={styles.dataItemTime}
            color="po_txt_color_2"
            align="center"
            breed="BU"
            size="l"
          >
            {minutes}
          </AText>
          <AText breed="R" size="2xs" color="po_txt_color_1">
            {t('web.personaloffice.bonuses.timer.minutes')}
          </AText>
        </Box>
        <Box align="center" direction="column" className={styles.dataItem}>
          <AText
            className={styles.dataItemTime}
            color="po_txt_color_2"
            align="center"
            breed="BU"
            size="l"
          >
            {seconds}
          </AText>
          <AText breed="R" size="2xs" color="po_txt_color_1">
            {t('web.personaloffice.bonuses.timer.seconds')}
          </AText>
        </Box>
      </Box>
    </Box>
  );
};
