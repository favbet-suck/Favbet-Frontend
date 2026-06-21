import { DateTime } from 'luxon';

const getIntervalCount = (
  dateTime: DateTime,
  duration: number = 60
): number => {
  const end = DateTime.local();
  const { minutes } = end.diff(dateTime, 'minutes');
  return minutes > 0 ? Math.floor(minutes / duration) + 1 : 1;
};

export default getIntervalCount;
