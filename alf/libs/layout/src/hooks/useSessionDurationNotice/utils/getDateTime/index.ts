import { DateTime } from 'luxon';

const getDateTime = (date: number) => DateTime.fromSeconds(date);

export default getDateTime;
