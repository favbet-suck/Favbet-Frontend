import { DateTime } from 'luxon';

export const DATE_FORMATS_TYPES = {
  BETS_HISTORY_DATE: 'dd/MM/yyyy',
  BETS_HISTORY_TIME: 'HH:mm:ss',
  EVENTS_LINE_DATE: 'dd.MM',
  EVENTS_LINE_TIME: 'HH:mm',
  EVENTS_DETAILS_DATE: 'dd.MM',
  EVENTS_DETAILS_TIME: 'HH:mm',
  BET_SLIP_DATE: 'dd/MM',
  BET_SLIP_TIME: 'HH:mm',
  MY_BETS_DATE: 'dd/MM/yyyy',
  MY_BETS_TIME: 'HH:mm:ss',
  MESSAGES: 'dd/MM/yyyy HH:mm',
  CLOCK: 'd M | HH:mm (z)',
  API: 'yyyy-MM-dd', // .toISODate()
  CLIENT_API: 'yyyy-MM-dd',
  dd_MM_yyyy: 'dd.MM.yyyy',
  API_WITH_TIME: 'yyyy-MM-dd HH:mm:ss',
  RESULTS_DATE: 'dd.MM - HH:mm',
  VIRTUAL_SPORTS_DATE_TIME: 'dd.MM - HH:mm',
  LOTTERY_HISTORY_DATE: 'yyyy-MM-dd',
  TEASER_TIME: 'HH:mm',
  DEPOSIT_HISTORY_DATE_TIME: 'dd/MM/yyyy HH:mm',
  BONUSES_DATE_FORMAT: 'dd.MM.yyyy | HH:mm',
  CASINO_ROUNDS_DATE_FORMAT: 'dd.MM.yyyy HH:mm',
  HOURS_MINUTES: 'HH:mm',
  DATE_WITH_TIME: 'yyyy-MM-dd HH:mm',
  dd_MM_yy: 'dd.MM.yy',
  HOURS_MINUTES_SECONDS: 'HH:mm:ss',
  FULL_TIME: 'hh:mm:ss',
  IN_HOUSE_JACKPOT_DATE_FORMAT: 'dd.MM.yy | HH:mm',
  PROMOTIONS_START_DATE: 'dd.MM.yyyy',
  PROMOTIONS_END_DATE: 'dd.MM.yyyy',
  PROMOTIONS_TIMER: 'dd hh mm ss'
};

type DateFormatValue =
  (typeof DATE_FORMATS_TYPES)[keyof typeof DATE_FORMATS_TYPES];
type DateFormatCollection = Record<string, DateFormatValue>;
type DateInput = string | number | Date | DateTime;
type FormatterProps = {
  date?: DateInput;
  format?: string;
  customTimezone?: string;
  withTZ?: boolean;
  fromUTC?: boolean;
};

export const DATE_FORMATS = {
  yyyy_MM_dd: /^\d{4}[-/.](0[1-9]|1[0-2])[-/.](0[1-9]|[12][0-9]|3[01])$/,
  dd_MM_yyyy: /^(0[1-9]|[12][0-9]|3[01])[-/.](0[1-9]|1[0-2])[-/.]\d{4}$/,
  yyyy_MM: /^\d{4}[-/.](0[1-9]|1[0-2])$/,
  MM_yyyy: /^(0[1-9]|1[0-2])[-/.]\d{4}$/
};

export const TIME_FORMATS = {
  HH_mm_ss: /^([01][0-9]|2[0-3])[:]([0-5][0-9])[:]([0-5][0-9])$/,
  HH_mm: /^([01][0-9]|2[0-3])[:]([0-5][0-9])$/
};

export const DATE_SEPARATORS = ['-', '/', '.'];

export const TIME_SEPARATORS = [':'];

export const DATETIME_SEPARATORS = [' '];

export const detectFormat = (strDateTime: string | number = '') => {
  const stringifiedDateTime = strDateTime.toString();
  console.warn('please, use "format" props for parse your specific format');
  if (/^[\d]+$/.test(stringifiedDateTime)) {
    return '';
  }
  let dateTimeSeparator = '';
  let parsedDate = [stringifiedDateTime];
  for (const separator of DATETIME_SEPARATORS) {
    if (stringifiedDateTime.split(separator).length === 2) {
      dateTimeSeparator = separator;
      parsedDate = stringifiedDateTime.split(separator);
    }
  }
  const [date = '', time = ''] = parsedDate;
  let dateFormat = '';
  let timeFormat = '';
  for (const [format, regExp] of Object.entries(DATE_FORMATS)) {
    if (regExp.test(date)) {
      let separator = '';
      for (const dateSeparator of DATE_SEPARATORS) {
        if (date.split(dateSeparator).length > 1) {
          separator = dateSeparator;
        }
      }
      dateFormat = format.split('_').join(separator);
    }
  }
  for (const [format, regExp] of Object.entries(TIME_FORMATS)) {
    if (regExp.test(time)) {
      let separator = '';
      for (const timeSeparator of TIME_SEPARATORS) {
        if (time.split(timeSeparator).length > 1) {
          separator = timeSeparator;
        }
      }
      timeFormat = format.split('_').join(separator);
    }
  }

  return dateTimeSeparator && !timeFormat
    ? ''
    : `${dateFormat}${dateTimeSeparator}${timeFormat}`;
};

export const mockFormatters = (
  timezone: string,
  formats: DateFormatCollection = DATE_FORMATS_TYPES
) => ({
  getDateTime: (props: FormatterProps = {}) => {
    const {
      date: customDate, // not set, string, timestamp, Date, DateTime
      format = '',
      customTimezone = timezone,
      withTZ = true,
      fromUTC = false
    } = props;
    let newDate: DateTime | null = null;
    const date = customDate || DateTime.now();
    const stringifiedDate = date.toString();

    if (date instanceof DateTime) {
      // if DateTime instance
      newDate = date;
    } else if (format) {
      newDate = DateTime.fromFormat(stringifiedDate, format);
    } else if (
      stringifiedDate.length === 10 &&
      /^[\d]+$/.test(stringifiedDate)
    ) {
      // if fromSeconds
      console.warn(
        'date from seconds will deprecate soon. Please, multiple it for 1000 if need or use other data format'
      );
      newDate = DateTime.fromSeconds(Number.parseInt(stringifiedDate, 10));
    } else if (stringifiedDate.length > 10) {
      // if fromMiliSeconds or ISO format
      const jsDate = /^[\d]+$/.test(stringifiedDate)
        ? Number.parseInt(stringifiedDate, 10)
        : Date.parse(stringifiedDate);
      if (!Number.isNaN(jsDate)) {
        newDate = DateTime.fromMillis(jsDate);
      }
    }

    if (!newDate) {
      // if format is not set - try to detect
      // and get dateTime instance by format
      console.warn('There is no custom format detected');
      newDate = DateTime.fromFormat(
        stringifiedDate,
        detectFormat(stringifiedDate)
      );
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

  getFormats: () => formats
});
