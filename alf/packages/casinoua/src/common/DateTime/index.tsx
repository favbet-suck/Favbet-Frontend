import { useMemo } from 'react';
import clsx from 'clsx';
import { AText, ATextSizeProps, Box } from '@alf/uikit';
import { IS_SERVER_RENDER, useIsMounted } from '@namespace/helpers';
import { useI18n } from '@namespace/i18n';
import {
  PROMO_TIMER_TYPES,
  PROMO_TYPES,
  usePromotionsStore
} from '@namespace/promotions';
import Timer from './Timer';

import styles from './index.module.css';

// for now we only support promotion and tournament
type CasinoUaPromoType =
  | typeof PROMO_TYPES.promotion
  | typeof PROMO_TYPES.tournament;

const promoTypePromoDatesTranslationKey: Record<CasinoUaPromoType, string> = {
  [PROMO_TYPES.promotion]: 'web.promotions.dates',
  [PROMO_TYPES.tournament]: 'web.tournaments.dates'
};

const getLabelFontSize = (
  isWithExtraSpace: boolean,
  isColumnDirection: boolean
) => {
  if (isWithExtraSpace) {
    return 'm';
  }
  return isColumnDirection ? 'xs' : 's';
};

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
  activePromoType?: CasinoUaPromoType;
  finishedTextColor?: string;
  isWithExtraSpace?: boolean;
  isFinishBtnWithBackground?: boolean;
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
  activePromoType = PROMO_TYPES.promotion,
  finishedTextColor = 'txt_color_7',
  isWithExtraSpace = false,
  isFinishBtnWithBackground = false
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

  return timerType === PROMO_TIMER_TYPES.FINISHED && !isRecentlyPromo ? (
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
        />
      ) : (
        <Box
          className={clsx([
            isColumnDirection ? styles.wrapperColumn : styles.wrapperRow,
            isWithExtraSpace && styles.wrapperExtraGap
          ])}
          padding="0 s"
        >
          {!isRecentlyPromo && (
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
