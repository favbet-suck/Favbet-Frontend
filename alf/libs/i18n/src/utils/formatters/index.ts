import { DateTime, Duration } from 'luxon';
import { DateFormats } from '../../types/dateFormats';
import { Replacers } from '../../types/replacers';
import { detectFormat } from '../detectFormat';

type WeekDay =
  | 'MONDAY'
  | 'TUESDAY'
  | 'WEDNESDAY'
  | 'THURSDAY'
  | 'FRIDAY'
  | 'SATURDAY'
  | 'SUNDAY';

const WEEK_DAYS_MAP = {
  MONDAY: 'weekdays.monday',
  TUESDAY: 'weekdays.tuesday',
  WEDNESDAY: 'weekdays.wednesday',
  THURSDAY: 'weekdays.thursday',
  FRIDAY: 'weekdays.friday',
  SATURDAY: 'weekdays.saturday',
  SUNDAY: 'weekdays.sunday'
};

const WEEK_DAYS_SHORT_MAP = {
  MONDAY: 'weekdays.mon',
  TUESDAY: 'weekdays.tue',
  WEDNESDAY: 'weekdays.wed',
  THURSDAY: 'weekdays.thu',
  FRIDAY: 'weekdays.fri',
  SATURDAY: 'weekdays.sat',
  SUNDAY: 'weekdays.sun'
};

const MONTHS = [
  'month.january',
  'month.february',
  'month.march',
  'month.april',
  'month.may',
  'month.june',
  'month.july',
  'month.august',
  'month.september',
  'month.october',
  'month.november',
  'month.december'
];

export type GetDateTimeProps = {
  date?: string | number | Date | DateTime | null;
  format?: DateFormats[keyof DateFormats];
  customTimezone?: string;
  withTZ?: boolean;
  fromUTC?: boolean;
};

export const formatters = (
  timezone: string,
  formats: DateFormats = {} as DateFormats,
  t: (tKey: string, value?: Replacers) => string
) => ({
  getDateTime: (props: GetDateTimeProps = {}): DateTime => {
    const {
      date: customDate, // not set, string, timestamp, Date, DateTime
      format = '',
      customTimezone = timezone,
      withTZ = true,
      fromUTC = false
    } = props;
    let newDate = null;
    const date = customDate || DateTime.now();

    if (date instanceof DateTime) {
      newDate = date;
    } else {
      const dateStr = String(date);

      if (format) {
        newDate = DateTime.fromFormat(dateStr, format);
      } else if (dateStr.length === 10 && /^\d+$/.test(dateStr)) {
        // if fromSeconds
        console.warn(
          'date from seconds will deprecate soon. Please, multiple it for 1000 if need or use other data format'
        );
        newDate = DateTime.fromSeconds(Number.parseInt(dateStr, 10));
      } else if (dateStr.length > 10) {
        // if fromMilliSeconds or ISO format
        const jsDate = /^\d+$/.test(dateStr)
          ? Number.parseInt(dateStr, 10)
          : Date.parse(dateStr);
        if (!Number.isNaN(jsDate)) {
          newDate = DateTime.fromMillis(jsDate);
        }
      }
    }

    if (!newDate) {
      // if format is not set - try to detect
      // and get dateTime instance by format
      console.warn('There is no custom format detected');
      const dateStr = String(date);
      newDate = DateTime.fromFormat(dateStr, detectFormat(dateStr));
    }

    // set additional conversations
    if (newDate) {
      if (fromUTC) {
        newDate = newDate.plus({ minutes: newDate.offset });
      }

      if (withTZ) {
        newDate = newDate.setZone(customTimezone);
      }
    }

    return newDate;
  },

  localizeWeekDay: (weekDay: WeekDay, short = false) =>
    t(
      (short ? WEEK_DAYS_SHORT_MAP : WEEK_DAYS_MAP)[
        weekDay.toUpperCase() as WeekDay
      ]
    ),

  localizeMonth: (month: number) => t(MONTHS[month]),

  getFormat: (format: keyof DateFormats) => formats[format],

  getFormats: () => formats,

  msToHoursAndMinutes: (milliseconds: number) =>
    Duration.fromMillis(milliseconds).toFormat('hh:mm'),

  localTimeIsActual: (
    from: string,
    to: string,
    getDateTime: (props?: GetDateTimeProps) => DateTime
  ) => {
    const today = getDateTime();
    if (from && to) {
      return (
        today > getDateTime({ date: from }) && today < getDateTime({ date: to })
      );
    }

    if (from) {
      return today > getDateTime({ date: from });
    }

    if (to) {
      return today < getDateTime({ date: to });
    }

    return false;
  },

  fromMillis: (date: string, format: keyof DateFormats) =>
    DateTime.fromMillis(new Date(date).getTime()).toFormat(format) || ''
});
