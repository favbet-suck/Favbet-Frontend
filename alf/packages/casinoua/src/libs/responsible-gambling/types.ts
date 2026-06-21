import { DateTime } from 'luxon';

export type DateHelper = {
  getDateTime: (input?: { date: number }) => DateTime;
};

export type FormatOptions = {
  f: DateHelper;
  format: string;
};
