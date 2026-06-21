import { FFunction } from '@namespace/i18n';
import {
  makeDatesByDaysInterval,
  makeDatesByWeeksInterval
} from '../../common/DateTime/components/ScheduleDateTime/utils';
import {
  BONUSES_EXPIRED_TYPES,
  PROMO_FREQUENCY_STATES,
  PROMO_LIMITATION_STATES,
  SCHEDULING_TYPE
} from '../../constants';
import { BonusDetails, PromotionType } from '../../store/types';

const isUsePlex = import.meta.env.IS_USE_PLEX_API_GENERAL?.split(',').includes(
  'promotions'
);

const getValidBonuses = (
  promoBonuses: PromotionType[],
  userParticipatedBonuses: BonusDetails[],
  f: FFunction
): PromotionType[] =>
  promoBonuses
    ?.map((bonus) => {
      const {
        bonusTemplateId,
        isBonusRepeatable,
        periodEnd,
        periodStart,
        nDays,
        frequencyDays,
        frequency,
        setSchedule,
        repetitionsTotal,
        limitPerPlayer = 0,
        period,
        startTime,
        endTime,
        repeatEvery,
        daysOfWeek
      } = bonus;
      const startTimeInMinutes = startTime
        ? startTime.split(':').reduce((acc, time) => 60 * acc + +time, 0)
        : 0;
      const endTimeInMinutes = endTime
        ? endTime?.split(':').reduce((acc, time) => 60 * acc + +time, 0)
        : 0;
      const currentDate = f.getDateTime();
      const periodEndDate = setSchedule
        ? f
            .getDateTime({ date: periodEnd })
            .startOf('day')
            .plus({
              minutes: f.getDateTime().offset + endTimeInMinutes
            })
        : f.getDateTime({ date: periodEnd });
      const periodStartDate = setSchedule
        ? f
            .getDateTime({ date: periodStart })
            .startOf('day')
            .plus({
              minutes: f.getDateTime().offset + startTimeInMinutes
            })
        : f.getDateTime({ date: periodStart });
      let isBonusFinished = periodEndDate < currentDate;
      const frequencyDaysNumber = isUsePlex ? frequencyDays : nDays;

      const currentBonus = userParticipatedBonuses?.find(
        ({ bonusTemplateId: bTId }) => bTId === Number(bonusTemplateId)
      );

      if (setSchedule) {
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
                daysOfWeek
              });
        isBonusFinished = periodEndDate < currentDate || !possibleDates.length;
      }

      if (currentBonus) {
        const {
          stateDesc,
          bonusId,
          freespinId,
          freespinTime,
          bonusTime,
          bonusCount: crmBonusCount,
          bonusSourceType,
          bonuses = [],
          startedAt,
          allowPlayerToParticipate
        } = currentBonus;

        const { sec: bonusActivationTime } = bonusTime ||
          freespinTime || { sec: 0 };
        const bonusActivationDateTime = bonusSourceType?.startsWith('bs')
          ? f.getDateTime({
              date: bonuses.length ? bonuses[0]?.createdAt : startedAt,
              fromUTC: true
            })
          : f.getDateTime({
              date: bonusActivationTime * 1000
            });
        const possibleBonusActivationTime = bonusSourceType?.startsWith('bs')
          ? f
              .getDateTime({
                date: bonuses.length ? bonuses[0]?.createdAt : startedAt,
                fromUTC: true
              })
              ?.plus({
                days:
                  (bonuses.length &&
                  frequency === PROMO_FREQUENCY_STATES.ONCE_PER_N_DAYS
                    ? frequencyDaysNumber
                    : 0) ?? 0
              })
          : f
              .getDateTime({
                date: bonusActivationTime * 1000
              })
              ?.plus({
                days:
                  (frequency === PROMO_FREQUENCY_STATES.ONCE_PER_N_DAYS
                    ? frequencyDaysNumber
                    : 0) ?? 0
              });
        const isBsBonusUnavailable =
          bonusSourceType?.startsWith('bs') &&
          (!bonuses.length ||
            BONUSES_EXPIRED_TYPES.includes(
              bonuses[0]?.status as (typeof BONUSES_EXPIRED_TYPES)[number]
            )) &&
          !allowPlayerToParticipate; // condition for bs bonus due to specific bonus response
        const bonusStatus = stateDesc || bonuses[0]?.status;
        const bonusCount = crmBonusCount || bonuses?.length;
        const isBonusFinishedByLimitation =
          bonusActivationDateTime > periodStartDate &&
          possibleBonusActivationTime > periodEndDate &&
          BONUSES_EXPIRED_TYPES.includes(
            bonusStatus as (typeof BONUSES_EXPIRED_TYPES)[number]
          );

        if (setSchedule) {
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
          isBonusFinished =
            periodEndDate < currentDate || !possibleDates.length;
        }

        if (
          !isBsBonusUnavailable &&
          !(
            repetitionsTotal === PROMO_LIMITATION_STATES.LIMITED &&
            (bonusCount > (limitPerPlayer ?? 0) ||
              (bonusCount === limitPerPlayer &&
                BONUSES_EXPIRED_TYPES.includes(
                  bonusStatus as (typeof BONUSES_EXPIRED_TYPES)[number]
                )))
          ) &&
          (!BONUSES_EXPIRED_TYPES.includes(
            bonusStatus as (typeof BONUSES_EXPIRED_TYPES)[number]
          ) ||
            isBonusRepeatable)
        ) {
          return {
            ...bonus,
            bonusCount,
            bonusId: bonusId || freespinId || bonuses[0]?.id,
            bonusSourceType,
            isBonusFinished: isBonusFinished || isBonusFinishedByLimitation,
            isBonusActive: bonusStatus
              ? !BONUSES_EXPIRED_TYPES.includes(
                  bonusStatus as (typeof BONUSES_EXPIRED_TYPES)[number]
                )
              : false,
            ...(frequency === PROMO_FREQUENCY_STATES.ONCE_PER_N_DAYS &&
              bonusActivationDateTime > periodStartDate && {
                possibleBonusActivationTime
              }),
            originalPeriodStart: periodStart,
            ...(frequency === PROMO_FREQUENCY_STATES.ONCE_PER_N_DAYS &&
              !setSchedule &&
              possibleBonusActivationTime > periodStartDate &&
              possibleBonusActivationTime > currentDate &&
              possibleBonusActivationTime < periodEndDate &&
              currentDate > periodStartDate && {
                periodStart: possibleBonusActivationTime
              }),
            ...(isBonusFinishedByLimitation && {
              periodEnd: f.getDateTime({
                date: bonusActivationTime * 1000
              })
            })
          };
        }
        return null;
      }

      return { ...bonus, isBonusFinished } as PromotionType;
    })
    .filter((bonus): bonus is PromotionType => bonus !== null)
    .sort((a, b) => (b.bonusId || 0) - (a.bonusId || 0));

export default getValidBonuses;
