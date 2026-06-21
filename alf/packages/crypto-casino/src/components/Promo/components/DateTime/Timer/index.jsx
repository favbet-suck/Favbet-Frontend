import { useEffect, useMemo } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { useCountdown } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import { PROMO_TIMER_TYPES, promotionsActions } from '@namespace/promotions';

import styles from './index.module.css';

const { SET_TIMER_IS_COMPLETED } = promotionsActions;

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
  labelFontSize,
  classNames,
  isLabelVisible = false
}) => {
  const { t, f } = useI18n();

  const time = useMemo(() => {
    if (timerType === PROMO_TIMER_TYPES.END) {
      return f.getDateTime({ date: periodEnd }).ts - f.getDateTime().toMillis();
    }
    if (timerType === PROMO_TIMER_TYPES.BEGIN) {
      return (
        f.getDateTime({ date: periodStart }).ts - f.getDateTime().toMillis()
      );
    }
    return null;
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
        isWithExtraSpace && styles.wrapperExtraGap,
        classNames?.wrapperColumn
      ])}
    >
      {isLabelVisible && (
        <AText
          breed={isWithExtraSpace ? 'BU' : 'R'}
          size={labelFontSize}
          color={titleTextColor}
          data-role="promotions-timer-text"
          className={clsx([styles.timerText, classNames?.timerText])}
        >
          {t(`web.promo.timer.${timerType}`)}
        </AText>
      )}
      <Box
        data-role="promotions-timer"
        align="center"
        className={clsx([
          isWithExtraSpace
            ? styles.timerExtraSpaceWrapper
            : styles.timerWrapper,
          classNames?.timerWrapper
        ])}
      >
        <Box direction="column" align="center" gap="xs">
          <Box
            align="center"
            justify="center"
            className={clsx([
              styles.timerBackground,
              classNames?.timerBackground
            ])}
          >
            <AText
              breed="B"
              {...(!isPromoItem ? { size: '4xl' } : {})}
              color={dateTextColor}
              className={clsx([styles.timerBackgroundTxt])}
            >
              {days}
            </AText>
          </Box>
          <AText
            breed="R"
            size={isPromoItem ? '2xs' : 's'}
            color={dateLabelTextColor}
            className={styles.timerItem}
          >
            {t('web.promo.timer.days')}
          </AText>
        </Box>
        <Box direction="column" align="center" gap="xs">
          <Box
            align="center"
            justify="center"
            className={clsx([
              styles.timerBackground,
              classNames?.timerBackground
            ])}
          >
            <AText
              breed="B"
              {...(!isPromoItem ? { size: '4xl' } : {})}
              color={dateTextColor}
              className={clsx([styles.timerBackgroundTxt])}
            >
              {hours}
            </AText>
          </Box>
          <AText
            breed="R"
            size={isPromoItem ? '2xs' : 's'}
            color={dateLabelTextColor}
            className={styles.timerItem}
          >
            {t('web.promo.timer.hours')}
          </AText>
        </Box>
        <Box direction="column" align="center" gap="xs">
          <Box
            align="center"
            justify="center"
            className={clsx([
              styles.timerBackground,
              classNames?.timerBackground
            ])}
          >
            <AText
              breed="B"
              {...(!isPromoItem ? { size: '4xl' } : {})}
              color={dateTextColor}
              className={clsx([styles.timerBackgroundTxt])}
            >
              {minutes}
            </AText>
          </Box>
          <AText
            breed="R"
            size={isPromoItem ? '2xs' : 's'}
            color={dateLabelTextColor}
            className={styles.timerItem}
          >
            {t('web.promo.timer.minutes')}
          </AText>
        </Box>
        <Box direction="column" align="center" gap="xs">
          <Box
            align="center"
            justify="center"
            className={clsx([
              styles.timerBackground,
              classNames?.timerBackground
            ])}
          >
            <AText
              breed="B"
              {...(!isPromoItem ? { size: '4xl' } : {})}
              color={dateTextColor}
              className={clsx([styles.timerBackgroundTxt])}
            >
              {seconds}
            </AText>
          </Box>
          <AText
            breed="R"
            size={isPromoItem ? '2xs' : 's'}
            color={dateLabelTextColor}
            className={styles.timerItem}
          >
            {t('web.promo.timer.seconds')}
          </AText>
        </Box>
      </Box>
    </Box>
  );
};

export default Timer;
