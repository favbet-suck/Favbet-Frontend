import { useEffect, useMemo } from 'react';
import clsx from 'clsx';
import { DateTime } from 'luxon';
import { AText, ATextSizeProps, Box } from '@alf/uikit';
import { useCountdown } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { PROMO_TIMER_TYPES, PROMO_TYPES } from '../../../../constants';
import { promotionsActions } from '../../../../store';

import styles from './index.module.css';

const { SET_TIMER_IS_COMPLETED } = promotionsActions;

type TimerProps = {
  periodStart: string | number | DateTime;
  periodEnd: string | number | DateTime;
  timerType: string;
  dateTextColor?: string;
  dateTextSize?: ATextSizeProps;
  promoType?: string;
  isPromoDetailsPage: boolean;
  timerTitleColor?: string;
  classNames?: Record<string, string>;
};

const Timer = ({
  periodStart = '',
  periodEnd = '',
  timerType = '',
  dateTextColor = '',
  dateTextSize = 'xl',
  promoType = PROMO_TYPES.promotion,
  isPromoDetailsPage = false,
  timerTitleColor = 'po_txt_color_3',
  classNames = {}
}: TimerProps) => {
  const { t, f } = useI18n();

  const { timerTitle = '', timerDate = '' } = classNames;

  const time = useMemo(() => {
    if (timerType === PROMO_TIMER_TYPES.END) {
      return (
        f.getDateTime({ date: periodEnd }).toMillis() -
        f.getDateTime().toMillis()
      );
    }
    if (
      timerType === PROMO_TIMER_TYPES.BEGIN ||
      timerType === PROMO_TIMER_TYPES.AVAILABLE_AGAIN
    ) {
      return (
        f.getDateTime({ date: periodStart }).toMillis() -
        f.getDateTime().toMillis()
      );
    }
    return null;
  }, [f, periodEnd, periodStart, timerType]);

  const { days, hours, minutes, seconds, isCompleted } = useCountdown(
    time || 0
  );

  useEffect(() => {
    if (isCompleted) {
      SET_TIMER_IS_COMPLETED(isCompleted);
    }
  }, [isCompleted]);

  return (
    <Box
      direction="column"
      className={clsx([styles.timerContainer, styles[promoType]])}
    >
      <AText
        breed="R"
        size="s"
        color={isPromoDetailsPage ? 'txt_color_6' : timerTitleColor}
        className={clsx([styles.timerTitle, timerTitle])}
        data-role="promotions-timer-text"
      >
        {t(`web.promo.timer.${timerType}`)}
      </AText>
      <Box data-role="promotions-timer" align="center">
        <AText
          breed="B"
          size={dateTextSize}
          color={dateTextColor}
          data-role="promotions-timer-days"
          className={timerDate}
        >
          {days}
        </AText>
        <AText
          breed="B"
          size={dateTextSize}
          color={dateTextColor}
          className={clsx([styles.timerDivider, timerDate])}
          data-role="promotions-timer-divider"
        >
          :
        </AText>
        <AText
          breed="B"
          size={dateTextSize}
          color={dateTextColor}
          data-role="promotions-timer-hours"
          className={timerDate}
        >
          {hours}
        </AText>
        <AText
          breed="B"
          size={dateTextSize}
          color={dateTextColor}
          className={clsx([styles.timerDivider, timerDate])}
          data-role="promotions-timer-divider"
        >
          :
        </AText>
        <AText
          breed="B"
          size={dateTextSize}
          color={dateTextColor}
          data-role="promotions-timer-minutes"
          className={timerDate}
        >
          {minutes}
        </AText>
        <AText
          breed="B"
          size={dateTextSize}
          color={dateTextColor}
          className={clsx([styles.timerDivider, timerDate])}
          data-role="promotions-timer-divider"
        >
          :
        </AText>
        <AText
          breed="B"
          size={dateTextSize}
          color={dateTextColor}
          data-role="promotions-timer-seconds"
          className={timerDate}
        >
          {seconds}
        </AText>
      </Box>
    </Box>
  );
};

export default Timer;
