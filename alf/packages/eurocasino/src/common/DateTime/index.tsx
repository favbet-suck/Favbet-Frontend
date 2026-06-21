import { useEffect, useMemo } from 'react';
import clsx from 'clsx';
import { AText, ATextSizeProps, Box } from '@alf/uikit';
import { IS_SERVER_RENDER, useIsMounted } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import {
  PROMO_TIMER_TYPES,
  PROMOTION_ITEM_TYPES,
  usePromotionsStore
} from '@namespace/promotions';
import Timer from './Timer';

import styles from './index.module.css';

const getLabelFontSize = (
  isWithExtraSpace: boolean,
  isColumnDirection: boolean
) => {
  if (isWithExtraSpace) {
    return 'm';
  }
  return isColumnDirection ? 'xs' : 's';
};

type PromoTimerType =
  (typeof PROMO_TIMER_TYPES)[keyof typeof PROMO_TIMER_TYPES];

type DateTimeProps = {
  showTimerInsteadPeriod: boolean;
  periodStart: string;
  periodEnd: string;
  isRecentlyPromo?: boolean;
  isPromoItem?: boolean;
  isColumnDirection?: boolean;
  dateTextColor?: string;
  dateTextSize?: ATextSizeProps;
  titleTextColor?: string;
  dateLabelTextColor?: string;
  className?: string;
  finishedTextColor?: string;
  isWithExtraSpace?: boolean;
  isFinishBtnWithBackground?: boolean;
  activePromoType?: string;
  onStatusChange?: (isFinished: boolean) => void;
  isShowTimerTitle?: boolean;
  onTimerTypeChange?: (type: PromoTimerType | undefined) => void;
  isWidget?: boolean;
};

const DateTime = ({
  showTimerInsteadPeriod,
  periodStart,
  periodEnd,
  isRecentlyPromo = false,
  isPromoItem = false,
  isColumnDirection = false,
  dateTextColor,
  dateTextSize,
  titleTextColor,
  dateLabelTextColor,
  className,
  finishedTextColor = 'state_info',
  isWithExtraSpace = false,
  isFinishBtnWithBackground = false,
  activePromoType,
  onStatusChange,
  isShowTimerTitle,
  onTimerTypeChange,
  isWidget = false
}: DateTimeProps) => {
  const isCompleted = usePromotionsStore('isCompleted');
  const currentDate = new Date();
  const periodStartDate = new Date(periodStart);
  const periodEndDate = new Date(periodEnd);
  const { t, f } = useI18n();
  const isMounted = useIsMounted();
  const DATE_FORMATS_TYPES = f.getFormats();
  const startDate = f
    .getDateTime({ date: periodStart })
    .toFormat(DATE_FORMATS_TYPES.PROMOTIONS_START_DATE);
  const endDate = f
    .getDateTime({ date: periodEnd })
    .toFormat(DATE_FORMATS_TYPES.PROMOTIONS_END_DATE);

  const labelFontSize = getLabelFontSize(isWithExtraSpace, isColumnDirection);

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

    return undefined;
  }, [currentDate, periodEndDate, periodStartDate, isCompleted]); // isCompleted update timer type

  useEffect(() => {
    if (!onStatusChange) {
      return;
    }
    onStatusChange(timerType === PROMO_TIMER_TYPES.FINISHED);
  }, [timerType, onStatusChange]);

  useEffect(() => {
    onTimerTypeChange?.(timerType);
  }, [timerType, onTimerTypeChange]);

  const dateWrapperClassName = useMemo(() => {
    if (showTimerInsteadPeriod && !isColumnDirection) {
      return styles.dateWrapperTimer;
    }
    if (isRecentlyPromo || isColumnDirection) {
      return styles.dateWrapperRecentlyPromo;
    }

    return styles.dateWrapper;
  }, [isRecentlyPromo, isColumnDirection, showTimerInsteadPeriod]);

  if (!isMounted || IS_SERVER_RENDER) {
    return null;
  }

  return timerType === PROMO_TIMER_TYPES.FINISHED &&
    !isRecentlyPromo &&
    activePromoType !== PROMOTION_ITEM_TYPES.PROMOTION ? (
    <Box
      className={clsx([
        styles.finished,
        isFinishBtnWithBackground && styles.finishWithBackground,
        className
      ])}
      align="center"
    >
      <AText breed="BU" size="2xl" color={finishedTextColor}>
        {t('web.promo.timer.finished')}
      </AText>
    </Box>
  ) : (
    <Box
      direction="row"
      align="center"
      className={clsx([dateWrapperClassName, className])}
    >
      {showTimerInsteadPeriod && !isRecentlyPromo ? (
        <Timer
          periodStart={periodStart}
          periodEnd={periodEnd}
          timerType={timerType}
          dateTextColor={dateTextColor}
          dateLabelTextColor={dateLabelTextColor}
          titleTextColor={titleTextColor}
          isPromoItem={isPromoItem}
          isColumnDirection={isColumnDirection}
          isWithExtraSpace={isWithExtraSpace}
          labelFontSize={labelFontSize}
          isShowTimerTitle={isShowTimerTitle}
          isWidget={isWidget}
        />
      ) : (
        <Box
          className={clsx([
            isColumnDirection ? styles.wrapperColumn : styles.wrapperRow,
            isWithExtraSpace && styles.wrapperExtraGap
          ])}
        >
          <Box className={styles.wrapperDate} direction="row" align="center">
            <AText
              data-role="promotions-date"
              size={dateTextSize}
              color={dateTextColor}
              breed="B"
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
