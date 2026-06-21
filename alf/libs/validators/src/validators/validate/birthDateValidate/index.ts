import { isEmpty, isNil, trim } from 'lodash-es';

type TypeMessages = { before: string; after: string };

const DEFAULT_MESSAGES: TypeMessages = {
  before: 'dateSelect.error.dateBeforeMinimalDate',
  after: 'dateSelect.error.dateAfterMaximalDate'
};

type TypeDateUtils = {
  getDateTime: (options?: {
    date?: string;
    format?: string;
    fromUTC?: boolean;
  }) => {
    minus: (date: number) => { startOf: (arg0: string) => Date };
    valueOf: () => number;
    startOf: (unit: string) => Date;
  };
  getFormats: () => { CLIENT_API: string };
};

const formatAllowedDate = (date: number, dateUtils: TypeDateUtils): Date =>
  dateUtils.getDateTime().minus(date).startOf('day');

export const birthDateValidate = (
  value: string,
  minDateOffset: number,
  maxDateOffset: number,
  dateUtils: TypeDateUtils,
  messages: TypeMessages = DEFAULT_MESSAGES
) => {
  if (isEmpty(value) || isNil(value) || isEmpty(trim(value))) {
    return true;
  }

  try {
    if (isNil(minDateOffset) || isNil(maxDateOffset) || isNil(dateUtils)) {
      return true;
    }

    const DATE_FORMATS_TYPES = dateUtils.getFormats();

    const inputDate = dateUtils.getDateTime({
      date: value,
      format: DATE_FORMATS_TYPES.CLIENT_API,
      fromUTC: false
    });

    const minAllowed = formatAllowedDate(minDateOffset, dateUtils);
    const maxAllowed = formatAllowedDate(maxDateOffset, dateUtils);

    const inputTime = inputDate.valueOf();

    const minTime = minAllowed.valueOf();
    const maxTime = maxAllowed.valueOf();

    const isDateTooOld = inputTime < minTime;
    const isDateTooYoung = inputTime > maxTime;

    if (isDateTooOld) {
      return messages.before;
    }

    if (isDateTooYoung) {
      return messages.after;
    }

    return true;
  } catch {
    return true;
  }
};
