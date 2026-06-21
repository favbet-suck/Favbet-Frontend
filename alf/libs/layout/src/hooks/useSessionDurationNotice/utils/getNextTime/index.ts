import { DateTime } from 'luxon';
import getDateTime from '../getDateTime';
import getIntervalCount from '../getIntervalCount';

const getNextTime = (date: number, duration: number = 60): DateTime => {
  const dateTime = getDateTime(date);
  const count = getIntervalCount(dateTime, duration);
  const minutes = count * duration;
  return dateTime.plus({ minutes });
};

export default getNextTime;
