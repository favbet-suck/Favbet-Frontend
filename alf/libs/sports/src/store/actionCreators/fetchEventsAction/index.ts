import { MutableRefObject } from 'react';
import { asyncAttempt } from '@namespace/helpers';
import { getEvents, GetEventsParams } from '../../../api/getEvents';
import { setEvents } from '../../reducers/sports';
import { initialState } from '../../store';

export const fetchEventsAction = async ({
  serviceId,
  lang,
  sportId,
  tournamentsIds = [],
  filterValue = {},
  betType,
  marginGroupId,
  lineKey,
  categoryIds = [],
  limit = initialState.limit,
  lineKeyRef
}: GetEventsParams & {
  filterValue: Record<string, unknown>;
  lineKey: string;
  lineKeyRef?: MutableRefObject<string | null>;
}) => {
  const [error, { result = [] } = {}] = await asyncAttempt(getEvents, {
    lang,
    serviceId,
    betType,
    limit,
    offset: 0,
    marginGroupId,
    ...(!tournamentsIds.length && { categoryIds }),
    ...(tournamentsIds.length
      ? { tournamentsIds }
      : { sportId: Number(sportId) }),
    ...filterValue
  });

  if (error) {
    console.error(error);
    return;
  }

  // todo this looks like a hack but in fact, we need a way to abort calls if they are no longer needed. This is a first try.
  // prevent setting non-actual data if we switched line before request ended
  if (lineKeyRef != null && lineKeyRef.current !== lineKey) {
    return;
  }

  // todo: remove using undefined here after migration of setEvents reducers
  setEvents({
    events: result,
    lineKey,
    limit,
    initialEventsLimit: undefined,
    dateFilterValue: undefined,
    isAllEventsLoaded: undefined
  });
};
