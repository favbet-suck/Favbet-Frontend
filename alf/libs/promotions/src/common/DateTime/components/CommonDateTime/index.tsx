import { useMemo } from 'react';
import clsx from 'clsx';
import { AText, ATextSizeProps, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import {
  PROMO_FREQUENCY_STATES,
  PROMO_TIMER_TYPES,
  PROMO_TYPES
} from '../../../../constants';
import { usePromotionsStore } from '../../../../store';
import { PromotionType } from '../../../../store/types';
import Timer from '../Timer';

import styles from '../../index.module.css';

const promoTypePromoDatesTranslationKey = {
  [PROMO_TYPES.promotion]: 'web.promotions.dates',
  [PROMO_TYPES.tournament]: 'web.tournaments.dates',
  [PROMO_TYPES.bonus]: 'web.bonuses.dates'
} as const;

type CommonDateTimeProps = {
  promoData: PromotionType;
  showTimerInsteadPeriod: boolean;
  isRecentlyPromo?: boolean;
  dateTextColor?: string;
  dateTextSize?: ATextSizeProps;
  activePromoType: string;
  isPromoDetailsPage: boolean;
  timerTitleColor?: string;
  classNames?: Record<string, string>;
};

const CommonDateTime = ({
  promoData,
  showTimerInsteadPeriod,
  isRecentlyPromo = false,
  dateTextColor,
  dateTextSize,
  activePromoType = PROMO_TYPES.promotion,
  isPromoDetailsPage = false,
  timerTitleColor,
  classNames = {}
}: CommonDateTimeProps) => {
  const { dateWrapper = '', timerTitle = '', timerDate = '' } = classNames;

  const { t, f } = useI18n();
  const isCompleted = usePromotionsStore('isCompleted');
  const { periodStart, periodEnd, frequency, bonusCount, originalPeriodStart } =
    promoData;
  const currentDate = f.getDateTime();
  const periodStartDate = f.getDateTime({ date: periodStart });
  const periodEndDate = f.getDateTime({ date: periodEnd });
  const originalPeriodStartDate = f.getDateTime({ date: originalPeriodStart });
  const DATE_FORMATS_TYPES = f.getFormats();
  const startDate = f
    .getDateTime({ date: periodStart })
    .toFormat(DATE_FORMATS_TYPES.PROMOTIONS_START_DATE);
  const endDate = f
    .getDateTime({ date: periodEnd })
    .toFormat(DATE_FORMATS_TYPES.PROMOTIONS_END_DATE);

  const timerType = useMemo(() => {
    if (periodStartDate <= currentDate && currentDate < periodEndDate) {
      return PROMO_TIMER_TYPES.END;
    }
    if (currentDate < periodStartDate) {
      return frequency === PROMO_FREQUENCY_STATES.ONCE_PER_N_DAYS &&
        (bonusCount ?? 0) > 0 &&
        originalPeriodStartDate < periodStartDate
        ? PROMO_TIMER_TYPES.AVAILABLE_AGAIN
        : PROMO_TIMER_TYPES.BEGIN;
    }
    if (periodEndDate <= currentDate) {
      return PROMO_TIMER_TYPES.FINISHED;
    }
    return '';
  }, [
    bonusCount,
    currentDate,
    periodEndDate,
    periodStartDate,
    isCompleted,
    frequency,
    originalPeriodStartDate
  ]); // isCompleted update timer type

  const dateWrapperClassName = useMemo(
    () =>
      isRecentlyPromo ? styles.dateWrapperRecentlyPromo : styles.dateWrapper,
    [isRecentlyPromo]
  );

  return timerType === PROMO_TIMER_TYPES.FINISHED && !isRecentlyPromo ? (
    <Box
      className={clsx([dateWrapperClassName, dateWrapper])}
      data-testid="common-date-time"
      data-role="common-date-time"
      align="center"
    >
      <Icon
        name="icons/general/item/clock2"
        color={isPromoDetailsPage ? 'txt_color_4' : 'txt_color_7'}
        className={styles.finishedIcon}
        size={isPromoDetailsPage ? 'l' : 's'}
        data-role="common-date-time-icon"
      />
      <AText
        breed="B"
        size={isPromoDetailsPage ? '3xl' : 'l'}
        color={isPromoDetailsPage ? 'txt_color_4' : 'txt_color_7'}
        data-role="common-date-time-title"
      >
        {t('web.promo.timer.finished')}
      </AText>
    </Box>
  ) : (
    <Box
      data-testid="common-date-time"
      direction="column"
      align="center"
      className={clsx([dateWrapperClassName, dateWrapper])}
      data-role="common-date-time-timer-wrapper"
    >
      {showTimerInsteadPeriod && !isRecentlyPromo ? (
        <Timer
          periodStart={periodStart}
          periodEnd={periodEnd}
          timerType={timerType}
          dateTextColor={dateTextColor}
          promoType={activePromoType}
          isPromoDetailsPage={isPromoDetailsPage}
          dateTextSize={dateTextSize}
          timerTitleColor={timerTitleColor}
          classNames={classNames}
        />
      ) : (
        <Box
          gap="xs"
          direction="column"
          className={clsx([styles.dateInnerWrapper, styles[activePromoType]])}
          data-role="common-date-time-timer-container"
        >
          {!isRecentlyPromo && (
            <AText
              data-role="promotions-date-text"
              breed="R"
              size="s"
              color={isPromoDetailsPage ? 'txt_color_6' : timerTitleColor}
              className={timerTitle}
            >
              {t(
                promoTypePromoDatesTranslationKey[
                  activePromoType as keyof typeof promoTypePromoDatesTranslationKey
                ]
              )}
            </AText>
          )}
          <AText
            data-role="promotions-date"
            size={dateTextSize}
            color={dateTextColor}
            breed="B"
            className={timerDate}
          >
            {`${startDate} - ${endDate}`}
          </AText>
        </Box>
      )}
    </Box>
  );
};

export default CommonDateTime;
