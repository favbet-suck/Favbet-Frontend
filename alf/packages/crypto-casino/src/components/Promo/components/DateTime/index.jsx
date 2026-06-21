import { useMemo } from 'react';
import clsx from 'clsx';
import { AText, Box } from '@alf/uikit';
import { IS_SERVER_RENDER, useIsMounted } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import {
  PROMO_TIMER_TYPES,
  PROMO_TYPES,
  usePromotionsStore
} from '@namespace/promotions';
import Timer from './Timer';

import styles from './index.module.css';

const promoTypePromoDatesTranslationKey = {
  [PROMO_TYPES.promotion]: 'web.promotions.dates',
  [PROMO_TYPES.tournament]: 'web.tournaments.dates'
};

const getLabelFontSize = (isWithExtraSpace, isColumnDirection) => {
  if (isWithExtraSpace) {
    return 'm';
  }
  return isColumnDirection ? 'xs' : 's';
};

const DateTime = ({
  showTimerInsteadPeriod,
  periodStart,
  periodEnd,
  isRecentlyPromo = false,
  isPromoItem = false,
  isPromoPage = false,
  isColumnDirection = false,
  dateTextColor,
  dateTextSize,
  titleTextColor,
  dateLabelTextColor,
  className,
  classNames,
  classNamesTimer,
  activePromoType = PROMO_TYPES.promotion,
  finishedTextColor = 'txt_color_7',
  isWithExtraSpace = false,
  isFinishBtnWithBackground = false,
  isHideWhenFinished = false,
  isPeriodLabelVisible = true,
  isTimerLabelVisible = false
}) => {
  const isCompleted = usePromotionsStore('isCompleted');
  const currentDate = new Date();
  const periodStartDate = new Date(periodStart);
  const periodEndDate = new Date(periodEnd);
  const { t, f } = useI18n();
  const isMounted = useIsMounted();
  const DATE_FORMATS_TYPES = f.getFormats();
  const startDate = f
    .getDateTime({ date: periodStart })
    .toFormat(DATE_FORMATS_TYPES.PROMOTIONS_START_DATE_SHORT);
  const endDate = f
    .getDateTime({ date: periodEnd })
    .toFormat(DATE_FORMATS_TYPES.PROMOTIONS_END_DATE_SHORT);

  const labelFontSize = getLabelFontSize(isWithExtraSpace, isColumnDirection);

  const isPeriodLabelHidden = isRecentlyPromo || !isPeriodLabelVisible;

  const timerType = useMemo(() => {
    if (periodStartDate <= currentDate && currentDate < periodEndDate) {
      return PROMO_TIMER_TYPES.END;
    }
    if (currentDate < periodStartDate) {
      return PROMO_TIMER_TYPES.BEGIN;
    }
    if (periodEndDate <= currentDate) {
      return PROMO_TIMER_TYPES.FINISHED;
    }
    return null;
  }, [currentDate, periodEndDate, periodStartDate, isCompleted]); // isCompleted update timer type

  const dateWrapperClassName = useMemo(() => {
    if (showTimerInsteadPeriod && !isColumnDirection) {
      return styles.dateWrapperTimer;
    }
    if (isRecentlyPromo || isColumnDirection) {
      return styles.dateWrapperRecentlyPromo;
    }

    return styles.dateWrapper;
  }, [isRecentlyPromo, isColumnDirection, showTimerInsteadPeriod]);

  const isShowTimerInsteadPeriod = showTimerInsteadPeriod && !isRecentlyPromo;

  const isTournamentFinished =
    timerType === PROMO_TIMER_TYPES.FINISHED &&
    !isRecentlyPromo &&
    activePromoType === PROMO_TYPES.tournament;

  if (
    !isMounted ||
    IS_SERVER_RENDER ||
    (isTournamentFinished && isHideWhenFinished)
  ) {
    return null;
  }

  return isTournamentFinished ? (
    <Box
      className={clsx([
        styles.finished,
        isFinishBtnWithBackground && styles.finishWithBackground,
        className
      ])}
      align="center"
    >
      <AText breed="RU" size="3xl" color={finishedTextColor}>
        {t('web.promo.timer.finished')}
      </AText>
    </Box>
  ) : (
    <Box
      direction="row"
      align="center"
      className={clsx([dateWrapperClassName, className])}
    >
      {isShowTimerInsteadPeriod ? (
        <Timer
          periodStart={periodStart}
          periodEnd={periodEnd}
          timerType={timerType}
          dateTextColor={dateTextColor}
          dateLabelTextColor={dateLabelTextColor}
          titleTextColor={titleTextColor}
          isPromoItem={isPromoItem}
          isPromoPage={isPromoPage}
          isColumnDirection={isColumnDirection}
          isWithExtraSpace={isWithExtraSpace}
          labelFontSize={labelFontSize}
          classNames={classNamesTimer}
          isLabelVisible={isTimerLabelVisible}
        />
      ) : (
        <Box
          className={clsx([
            isColumnDirection ? styles.wrapperColumn : styles.wrapperRow,
            isColumnDirection
              ? classNames?.wrapperColumn
              : classNames?.wrapperRow,
            isWithExtraSpace && styles.wrapperExtraGap
          ])}
        >
          {!isPeriodLabelHidden && (
            <AText
              className={styles.periodText}
              data-role="promotions-date-text"
              breed={isWithExtraSpace ? 'BU' : 'R'}
              size={labelFontSize}
              color={titleTextColor}
            >
              {t(promoTypePromoDatesTranslationKey[activePromoType])}
            </AText>
          )}
          <Box
            className={clsx(styles.wrapperDate, classNames?.wrapperDate)}
            direction="row"
            align="center"
          >
            <AText
              data-role="promotions-date"
              size={dateTextSize}
              color={dateTextColor}
              className={clsx([styles.dateText, classNames?.periodDateText])}
            >
              {`${startDate} - ${endDate}`}
            </AText>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default DateTime;
