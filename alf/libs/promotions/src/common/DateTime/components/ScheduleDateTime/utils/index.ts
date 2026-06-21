import { DateTime } from 'luxon';
import { FFunction } from '@namespace/i18n';

const DAYS_NUMBERS_MAP: { [key: string]: number } = {
  monday: 1,
  tuesday: 2,
  wednesday: 3,
  thursday: 4,
  friday: 5,
  saturday: 6,
  sunday: 7
};

type DateType = {
  from: DateTime;
  to: DateTime;
  dayOfWeek: number;
  isPeriod?: boolean;
};

export const makeDatesByDaysInterval = ({
  f,
  startDate,
  endDate,
  startTimeInMinutes,
  endTimeInMinutes,
  daysInterval
}: {
  f: FFunction;
  startDate: string;
  endDate: string;
  startTimeInMinutes: number;
  endTimeInMinutes: number;
  daysInterval: number;
}) => {
  const endDateTimeForInterval = f
    .getDateTime({ date: endDate })
    .plus({ minutes: endTimeInMinutes });

  let endDateTime = f
    .getDateTime({ date: startDate })
    .startOf('day')
    .plus({
      minutes: f.getDateTime().offset + endTimeInMinutes
    });
  const dates: {
    from: DateTime;
    to: DateTime;
    isPeriod?: boolean;
  }[] = [];

  for (
    let startDateTime = f
      .getDateTime({ date: startDate })
      .startOf('day')
      .plus({ minutes: f.getDateTime().offset + startTimeInMinutes });
    startDateTime <= endDateTimeForInterval;
    startDateTime = startDateTime.plus({
      days: daysInterval
    })
  ) {
    dates.push({ from: startDateTime, to: endDateTime });
    endDateTime = endDateTime.plus({
      days: daysInterval
    });
  }

  return dates.filter(({ to }) => to > f.getDateTime());
};

export const makeDatesByWeeksInterval = ({
  f,
  startDate,
  endDate,
  startTimeInMinutes,
  endTimeInMinutes,
  weeksInterval,
  daysOfWeek,
  possibleBonusActivationTime
}: {
  f: FFunction;
  startDate: string;
  endDate: string;
  startTimeInMinutes: number;
  endTimeInMinutes: number;
  weeksInterval: number;
  daysOfWeek: string[];
  possibleBonusActivationTime?: DateTime;
}) => {
  const possibleDaysNumbers: number[] = daysOfWeek.map(
    (day) => DAYS_NUMBERS_MAP[day]
  );

  const endDateTimeForInterval = f.getDateTime({ date: endDate }).endOf('week');
  const dates: DateType[] = [];

  for (
    let startDateTime = f.getDateTime({ date: startDate }).startOf('week');
    startDateTime <= endDateTimeForInterval;
    startDateTime = startDateTime.plus({
      days: 1
    })
  ) {
    dates.push({
      from: startDateTime.plus({
        minutes: f.getDateTime().offset + startTimeInMinutes
      }),
      to: startDateTime.plus({
        minutes: f.getDateTime().offset + endTimeInMinutes
      }),
      dayOfWeek: startDateTime.weekday
    });
  }

  const datesGroupedByWeeks: DateType[][] = dates
    .filter(({ dayOfWeek }) => possibleDaysNumbers.includes(dayOfWeek))
    .reduce<DateType[][]>((acc, item, index) => {
      const chunkIndex = Math.floor(index / possibleDaysNumbers.length);

      if (!acc[chunkIndex]) {
        acc[chunkIndex] = [];
      }

      acc[chunkIndex].push(item);

      return acc;
    }, [])
    .filter((datesArray) =>
      datesArray.some(({ from }) => from > f.getDateTime({ date: startDate }))
    );

  const filteredWeeksByInterval = getEveryNthElementOfArray(
    datesGroupedByWeeks,
    weeksInterval
  );

  return makeFromToInterval({
    dates: filteredWeeksByInterval.flat().filter(
      ({ from, to }) =>
        (possibleBonusActivationTime
          ? to > possibleBonusActivationTime
          : from >= f.getDateTime({ date: startDate }).startOf('day')) &&
        to <=
          f.getDateTime({ date: endDate }).plus({
            minutes: endTimeInMinutes
          })
    ),
    f,
    startDate: f.getDateTime({ date: startDate }).plus({
      minutes: startTimeInMinutes
    }),
    endDate: f.getDateTime({ date: endDate }).plus({
      minutes: endTimeInMinutes
    })
  });
};

const makeFromToInterval = ({
  dates,
  f,
  startDate,
  endDate
}: {
  dates: DateType[];
  f: FFunction;
  startDate: DateTime;
  endDate: DateTime;
}) => {
  const now = f.getDateTime();
  let periodStart = now;
  let periodEnd = now;
  const original = [...dates];
  const reversed = dates.reverse();

  if (
    dates.some(
      ({ from }) =>
        from.weekday === now.weekday && from.weekNumber === now.weekNumber
    )
  ) {
    if (
      dates.some(
        ({ from, to }) =>
          from.weekday === now.weekday &&
          from.weekNumber === now.weekNumber &&
          now > to
      )
    ) {
      const filteredDates = original.filter(
        ({ from, to }) => from >= f.getDateTime().startOf('day') && to > now
      );

      if (!filteredDates.length) {
        return [];
      }

      const [{ from, to }] = filteredDates;
      periodStart = from;
      periodEnd = to;
    }

    // Define start of dates interval, so that's why need reversed array of dates
    for (const date of reversed) {
      const { from } = date;
      const periodStartHours = periodStart.diff(from, 'hours').toObject().hours;

      if (from && periodStartHours && Math.abs(periodStartHours) <= 24) {
        periodStart = from;
      }
    }
    // Define end of dates interval
    for (const date of original) {
      const { to } = date;
      const periodEndHours = periodEnd.diff(to, 'hours').toObject().hours;

      if (to && periodEndHours && Math.abs(periodEndHours) <= 24) {
        periodEnd = to;
      }
    }
  } else {
    const filteredDates = original.filter(
      ({ from, to }) => from >= f.getDateTime().startOf('day') && to > now
    );

    if (!filteredDates.length) {
      return [];
    }

    const [{ from, to }] = filteredDates;
    periodStart = from;
    periodEnd = to;

    for (const date of original) {
      const { to: currentEndDate } = date;
      const periodEndHours = periodEnd
        .diff(currentEndDate, 'hours')
        .toObject().hours;

      if (to && periodEndHours && Math.abs(periodEndHours) <= 24) {
        periodEnd = currentEndDate;
      }
    }
  }

  const periodStartHours = periodStart
    .diff(periodEnd, 'hours')
    .toObject().hours;

  return [
    {
      from: periodStart < startDate ? startDate : periodStart,
      to: periodEnd > endDate ? endDate : periodEnd,
      isPeriod:
        (periodStartHours && Math.abs(periodStartHours) > 24) ||
        periodEnd.day !== periodStart.day
    }
  ].filter(({ to }) => to > f.getDateTime());
};

const getEveryNthElementOfArray = (array: DateType[][], nth: number) => {
  const result = [];

  for (let i = 0; i < array.length; i += nth) {
    result.push(array[i]);
  }

  return result;
};
