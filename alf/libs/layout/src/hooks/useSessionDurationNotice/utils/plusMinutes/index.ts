import { DateTime } from 'luxon';

const plusMinutes = (dateTime: DateTime, minutes: number) =>
  dateTime.plus({ minutes });

export default plusMinutes;
