import { useEffect, useMemo } from 'react';
import clsx from 'clsx';
import { AText, ATextSizeProps, Box } from '@alf/uikit';
import { useCountdown } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { PROMO_TIMER_TYPES, promotionsActions } from '@namespace/promotions';

import styles from './index.module.css';

const { SET_TIMER_IS_COMPLETED } = promotionsActions;

type TimerProps = {
  periodStart?: string;
  periodEnd?: string;
  timerType?: string;
  dateTextColor?: string;
  dateLabelTextColor?: string;
  titleTextColor?: string;
  isPromoItem?: boolean;
  isColumnDirection?: boolean;
  isWithExtraSpace?: boolean;
  labelFontSize?: ATextSizeProps;
};

const Timer = ({
  periodStart = '',
  periodEnd = '',
  timerType = '',
  dateTextColor = '',
  dateLabelTextColor = '',
  titleTextColor = '',
  isPromoItem = false,
  isColumnDirection = false,
  isWithExtraSpace = false,
  labelFontSize
}: TimerProps) => {
  const { t, f } = useI18n();

  const time = useMemo(() => {
    if (timerType === PROMO_TIMER_TYPES.END) {
      return (
        f.getDateTime({ date: periodEnd }).toMillis() -
        f.getDateTime().toMillis()
      );
    }

    if (timerType === PROMO_TIMER_TYPES.BEGIN) {
      return (
        f.getDateTime({ date: periodStart }).toMillis() -
        f.getDateTime().toMillis()
      );
    }

    return 0;
  }, [f, periodEnd, periodStart, timerType]);

  const { days, hours, minutes, seconds, isCompleted } = useCountdown(time);

  useEffect(() => {
    if (isCompleted) {
      SET_TIMER_IS_COMPLETED(isCompleted);
    }
  }, [isCompleted]);

  return (
    <Box
      className={clsx([
        isColumnDirection ? styles.wrapperColumn : styles.wrapperRow,
        isWithExtraSpace && styles.wrapperExtraGap
      ])}
    >
      <AText
        breed={isWithExtraSpace ? 'BU' : 'R'}
        size={labelFontSize}
        color={titleTextColor}
        data-role="promotions-timer-text"
        className={styles.timerText}
      >
        {t(`web.promo.timer.${timerType}`)}
      </AText>
      <Box
        data-role="promotions-timer"
        align="center"
        className={
          isWithExtraSpace ? styles.timerExtraSpaceWrapper : styles.timerWrapper
        }
      >
        <Box direction="column" align="center" gap="xs">
          <AText
            breed="B"
            {...(!isPromoItem ? { size: '4xl' } : {})}
            color={dateTextColor}
            className={clsx([
              styles.timerBackground,
              !isWithExtraSpace && styles.timerBackgroundMobile
            ])}
          >
            {days}
          </AText>
          <AText
            breed="R"
            size={isPromoItem ? 'xs' : 's'}
            color={dateLabelTextColor}
          >
            {t('web.promo.timer.days')}
          </AText>
        </Box>
        <Box direction="column" align="center" gap="xs">
          <AText
            breed="B"
            {...(!isPromoItem ? { size: '4xl' } : {})}
            color={dateTextColor}
            className={clsx([
              styles.timerBackground,
              !isWithExtraSpace && styles.timerBackgroundMobile
            ])}
          >
            {hours}
          </AText>
          <AText
            breed="R"
            size={isPromoItem ? 'xs' : 's'}
            color={dateLabelTextColor}
          >
            {t('web.promo.timer.hours')}
          </AText>
        </Box>
        <Box direction="column" align="center" gap="xs">
          <AText
            breed="B"
            {...(!isPromoItem ? { size: '4xl' } : {})}
            color={dateTextColor}
            className={clsx([
              styles.timerBackground,
              !isWithExtraSpace && styles.timerBackgroundMobile
            ])}
          >
            {minutes}
          </AText>
          <AText
            breed="R"
            size={isPromoItem ? 'xs' : 's'}
            color={dateLabelTextColor}
          >
            {t('web.promo.timer.minutes')}
          </AText>
        </Box>
        <Box direction="column" align="center" gap="xs">
          <AText
            breed="B"
            {...(!isPromoItem ? { size: '4xl' } : {})}
            color={dateTextColor}
            className={clsx([
              styles.timerBackground,
              !isWithExtraSpace && styles.timerBackgroundMobile
            ])}
          >
            {seconds}
          </AText>
          <AText
            breed="R"
            size={isPromoItem ? 'xs' : 's'}
            color={dateLabelTextColor}
          >
            {t('web.promo.timer.seconds')}
          </AText>
        </Box>
      </Box>
    </Box>
  );
};

export default Timer;
