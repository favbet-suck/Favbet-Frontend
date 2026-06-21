import { DateTime } from 'luxon';

const isAfterNextTime = (nextTime: DateTime) => nextTime < DateTime.local();

export default isAfterNextTime;
