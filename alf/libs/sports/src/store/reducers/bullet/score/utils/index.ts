import { groupBy } from 'lodash-es';
import { pick } from 'ramda';
import type { EventSetScore, SportsBook } from '../../../../types';
import type { UpdateScoreHandler } from '../types';

export const updateScore = (
  state: SportsBook,
  data: EventSetScore[],
  updateScoreHandler: UpdateScoreHandler
) => {
  const dataByEvent = groupBy(data, 'eventId');

  let eventsState = pick(['events', 'prevLineScore'], state);

  for (const eventUpdates of Object.values(dataByEvent)) {
    for (const eventData of eventUpdates) {
      eventsState = updateScoreHandler(eventsState, eventData);
    }
  }

  return eventsState;
};
