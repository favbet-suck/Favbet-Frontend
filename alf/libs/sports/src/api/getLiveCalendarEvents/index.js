import { camelizeKeys } from 'humps';
import { ENDPOINTS } from '@namespace/endpoints';
import { post } from '@namespace/helpers';

export const getLiveCalendarEvents = ({
  lang,
  offset,
  startTime,
  endTime,
  sports,
  timezone,
  isOnlyWithVideo
}) => {
  return post(ENDPOINTS.SPORTS.LINEOUT.CALENDAR_EVENTS, {
    lang,
    limit: 10,
    offset,
    start_time: startTime,
    end_time: endTime,
    sports,
    time_zone: timezone,
    video: isOnlyWithVideo ? 'yes' : 'no'
  }).then(camelizeKeys);
};
