import { useEffect, useMemo } from 'react';
import clsx from 'clsx';
import { AText, ATextSizeProps, Box } from '@alf/uikit';
import { useI18n } from '@namespace/i18n';
import { Icon } from '@namespace/icons2';
import {
  PROMO_FREQUENCY_STATES,
  PROMO_TIMER_TYPES,
  PROMO_TYPES,
  SCHEDULING_TYPE
} from '../../../../constants';
import { usePromotionsStore } from '../../../../store';
import { PromotionType } from '../../../../store/types';
import Timer from '../Timer';
import { makeDatesByDaysInterval, makeDatesByWeeksInterval } from './utils';

import styles from '../../index.module.css';

const promoTypePromoDatesTranslationKey = {
  [PROMO_TYPES.promotion]: 'web.promotions.dates',
  [PROMO_TYPES.tournament]: 'web.tournaments.dates',
  [PROMO_TYPES.bonus]: 'web.bonuses.dates'
} as const;

type ScheduleDateTimeProps = {
  promoData: PromotionType;
  showTimerInsteadPeriod: boolean;
  isRecentlyPromo?: boolean;
  dateTextColor?: string;
  dateTextSize?: ATextSizeProps;
  activePromoType: string;
  isPromoDetailsPage?: boolean;
  onScheduleTimerTypeChange?: (timerType: string) => void;
  timerTitleColor?: string;
  classNames?: Record<string, string>;
};

const ScheduleDateTime = ({
  promoData,
  showTimerInsteadPeriod,
  isRecentlyPromo = false,
  dateTextColor,
  dateTextSize,
  activePromoType = PROMO_TYPES.promotion,
  onScheduleTimerTypeChange = () => {},
  isPromoDetailsPage = false,
  timerTitleColor,
  classNames = {}
}: ScheduleDateTimeProps) => {
  const { dateWrapper = '', timerTitle = '', timerDate = '' } = classNames;

  const isCompleted = usePromotionsStore('isCompleted');
  const {
    periodStart,
    periodEnd,
    repeatEvery,
    period,
    startTime,
    endTime,
    daysOfWeek,
    showDateWhenActive,
    possibleBonusActivationTime,
    frequency,
    bonusCount,
    originalPeriodStart
  } = promoData;
  const { t, f } = useI18n();
  const currentDate = f.getDateTime();
  const DATE_FORMATS_TYPES = f.getFormats();
  const startDate = f
    .getDateTime({ date: periodStart })
    .toFormat(DATE_FORMATS_TYPES.PROMOTIONS_START_DATE);
  const endDate = f
    .getDateTime({ date: periodEnd })
    .toFormat(DATE_FORMATS_TYPES.PROMOTIONS_END_DATE);
  const startTimeInMinutes = startTime
    ? startTime
        .split(':')
        .slice(0, 2)
        .reduce((acc, time) => 60 * acc + +time, 0)
    : 0;
  const endTimeInMinutes = endTime
    ? endTime
        .split(':')
        .slice(0, 2)
        .reduce((acc, time) => 60 * acc + +time, 0)
    : 0;
  const periodEndDate = f
    .getDateTime({ date: endDate })
    .startOf('day')
    .plus({
      minutes: f.getDateTime().offset + endTimeInMinutes
    });
  const periodStartDate = f
    .getDateTime({ date: originalPeriodStart })
    .startOf('day')
    .plus({ minutes: f.getDateTime().offset + startTimeInMinutes });

  const possibleDates =
    period === SCHEDULING_TYPE.DAY
      ? makeDatesByDaysInterval({
          f,
          startDate: periodStart,
          endDate: periodEnd,
          startTimeInMinutes,
          endTimeInMinutes,
          daysInterval: repeatEvery
        })
      : makeDatesByWeeksInterval({
          f,
          startDate: periodStart,
          endDate: periodEnd,
          startTimeInMinutes,
          endTimeInMinutes,
          weeksInterval: repeatEvery,
          daysOfWeek,
          possibleBonusActivationTime
        });

  const filteredPossibleDates = possibleBonusActivationTime
    ? possibleDates.filter(({ to }) => to > possibleBonusActivationTime)
    : possibleDates;

  const [firstPossibleDate] = filteredPossibleDates || [{}];
  const correctDate = {
    ...firstPossibleDate,
    from:
      (possibleBonusActivationTime ?? 0) > (firstPossibleDate?.from ?? 0)
        ? (possibleBonusActivationTime ?? 0)
        : (firstPossibleDate?.from ?? 0)
  };
  const {
    from: nearestDateFrom,
    to: nearestDateTo,
    isPeriod
  } = correctDate || {};

  const timerType = useMemo(() => {
    if (currentDate > periodEndDate || !filteredPossibleDates.length) {
      return PROMO_TIMER_TYPES.FINISHED;
    }
    if (
      filteredPossibleDates.length &&
      currentDate > nearestDateFrom &&
      currentDate < nearestDateTo
    ) {
      return PROMO_TIMER_TYPES.END;
    }
    if (filteredPossibleDates.length && currentDate < nearestDateFrom) {
      return frequency === PROMO_FREQUENCY_STATES.ONCE_PER_N_DAYS &&
        bonusCount &&
        bonusCount > 0 &&
        periodStartDate < nearestDateFrom
        ? PROMO_TIMER_TYPES.AVAILABLE_AGAIN
        : PROMO_TIMER_TYPES.BEGIN;
    }
    return '';
  }, [
    bonusCount,
    filteredPossibleDates,
    isCompleted,
    currentDate,
    nearestDateFrom,
    nearestDateTo,
    periodEndDate,
    frequency,
    periodStartDate
  ]); // isCompleted update timer type

  useEffect(() => {
    onScheduleTimerTypeChange(timerType);
  }, [timerType, onScheduleTimerTypeChange]);

  const dateWrapperClassName = useMemo(
    () =>
      isRecentlyPromo ? styles.dateWrapperRecentlyPromo : styles.dateWrapper,
    [isRecentlyPromo]
  );

  const isDisplayTimer =
    (showTimerInsteadPeriod && !isRecentlyPromo) ||
    (!showTimerInsteadPeriod &&
      !showDateWhenActive &&
      !isRecentlyPromo &&
      currentDate > nearestDateFrom);

  const dateToDisplay = useMemo(() => {
    if (
      (showDateWhenActive || currentDate < nearestDateFrom) &&
      (period === SCHEDULING_TYPE.DAY ||
        (period === SCHEDULING_TYPE.WEEK && possibleDates.length === 1))
    ) {
      return isPeriod
        ? `${f
            .getDateTime({ date: nearestDateFrom })
            .toFormat(DATE_FORMATS_TYPES.PROMOTIONS_START_DATE)} - ${f
            .getDateTime({ date: nearestDateTo })
            .toFormat(DATE_FORMATS_TYPES.PROMOTIONS_END_DATE)}`
        : f
            .getDateTime({ date: nearestDateFrom })
            .toFormat(DATE_FORMATS_TYPES.PROMOTIONS_END_DATE);
    }

    return `${startDate} - ${endDate}`;
  }, [
    DATE_FORMATS_TYPES,
    endDate,
    f,
    isPeriod,
    nearestDateFrom,
    nearestDateTo,
    period,
    possibleDates,
    showDateWhenActive,
    startDate
  ]);

  if (timerType === PROMO_TIMER_TYPES.FINISHED && !isRecentlyPromo) {
    return (
      <Box
        className={clsx([dateWrapperClassName, dateWrapper])}
        data-testid="schedule-date-time"
        data-role="schedule-date-time"
        align="center"
      >
        <Icon
          name="icons/general/item/clock2"
          color={isPromoDetailsPage ? 'txt_color_4' : 'txt_color_7'}
          className={styles.finishedIcon}
          size={isPromoDetailsPage ? 'l' : 's'}
          data-role="schedule-date-time-icon"
        />
        <AText
          breed="B"
          size={isPromoDetailsPage ? '3xl' : 'l'}
          color={isPromoDetailsPage ? 'txt_color_4' : 'txt_color_7'}
          data-role="schedule-date-time-title"
        >
          {t('web.promo.timer.finished')}
        </AText>
      </Box>
    );
  }

  return (
    <Box
      direction="column"
      align="center"
      data-testid="schedule-date-time"
      data-role="schedule-date-time"
      className={clsx([dateWrapperClassName, dateWrapper])}
    >
      {isDisplayTimer ? (
        <Timer
          periodStart={nearestDateFrom}
          periodEnd={nearestDateTo}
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
          align="center"
          data-role="schedule-date-time-content"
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
            {dateToDisplay}
          </AText>
        </Box>
      )}
    </Box>
  );
};

export default ScheduleDateTime;
