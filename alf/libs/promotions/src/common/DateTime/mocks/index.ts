import { DateTime } from 'luxon';

// TODO: REMOVE THIS FILE AFTER FORMATTERS WILL BE MOVED TO TS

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

export const detectFormat = (strDateTime = '') => {
  console.warn('please, use "format" props for parse your specific format');
  if (/^[\d]+$/.test(strDateTime.toString())) {
    return '';
  }
  let dateTimeSeparator = '';
  let parsedDate = [strDateTime];
  for (const separator of DATETIME_SEPARATORS) {
    if (strDateTime.split(separator).length === 2) {
      dateTimeSeparator = separator;
      parsedDate = strDateTime.split(separator);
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

type GetDateTimeProps = {
  date?: string | number | Date | DateTime;
  format?: string;
  customTimezone?: string;
  withTZ?: boolean;
  fromUTC?: boolean;
};

export const formatters = (timezone: string, formats = DATE_FORMATS_TYPES) => ({
  getDateTime: (props: GetDateTimeProps = {}) => {
    const {
      date: customDate, // not set, string, timestamp, Date, DateTime
      format = '',
      customTimezone = timezone,
      withTZ = true,
      fromUTC = false
    } = props;
    let newDate = null;
    const date = customDate || DateTime.now();
    const dateStr = String(date);

    if (date instanceof DateTime) {
      // if DateTime instance
      newDate = date;
    } else if (format) {
      newDate = DateTime.fromFormat(dateStr, format);
    } else if (
      date.toString().length === 10 &&
      /^[\d]+$/.test(date.toString())
    ) {
      // if fromSeconds
      console.warn(
        'date from seconds will deprecate soon. Please, multiple it for 1000 if need or use other data format'
      );
      newDate = DateTime.fromSeconds(Number.parseInt(String(date), 10));
    } else if (dateStr.length > 10) {
      // if fromMiliSeconds or ISO format
      const jsDate = /^[\d]+$/.test(date.toString())
        ? Number.parseInt(dateStr, 10)
        : Date.parse(dateStr);
      if (!Number.isNaN(jsDate)) {
        newDate = DateTime.fromMillis(jsDate);
      }
    }

    if (!newDate) {
      // if format is not set - try to detect
      // and get dateTime instance by format
      console.warn('There is no custom format detected');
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

  getFormats: () => formats
});
