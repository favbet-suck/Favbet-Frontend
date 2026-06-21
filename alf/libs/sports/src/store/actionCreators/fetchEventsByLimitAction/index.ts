import { MutableRefObject } from 'react';
import { asyncAttempt } from '@namespace/helpers';
import { getEvents, GetEventsParams } from '../../../api/getEvents';
import { addEvents } from '../../reducers/sports';
import { initialState } from '../../store';

// TODO refactor: this looks like a blunt copy of fetchEventsAction. I think we can merge these into single action.
export const fetchEventsByLimitAction = async ({
  serviceId,
  lang,
  sportId,
  tournamentsIds = [],
  betType,
  categoryIds = [],
  offset,
  lineKey,
  filterValue = {},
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
    offset,
    categoryIds,
    ...(tournamentsIds.length
      ? { tournamentsIds }
      : { sportId: Number(sportId) }),
    ...filterValue
  });

  if (error) {
    console.error(error);
    return;
  }

  if (lineKeyRef != null && lineKeyRef.current !== lineKey) {
    return;
  }

  // todo: remove using undefined here after migration of addEvents reducers
  addEvents({
    events: result,
    lineKey,
    limit,
    isAllEventsLoaded: undefined
  });
};
