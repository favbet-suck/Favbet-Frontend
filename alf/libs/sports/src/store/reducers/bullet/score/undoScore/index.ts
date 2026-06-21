import { omitBy } from 'lodash-es';
import type { EventSetScore, SportsBook } from '../../../../types';
import type { UpdateScoreHandler } from '../types';
import { updateScore } from '../utils';

/**
 * Make undo events scores for all socket messages with the type 'event.undo_score'
 */
const undoEventScore: UpdateScoreHandler = (state, { eventId }) => {
  const event = state.events[eventId];

  if (!event) {
    return state;
  }

  const prevScore = state.prevLineScore.find(
    ({ eventId: id }) => id === eventId
  );

  return {
    events: {
      ...omitBy(state.events, ({ eventId: id }) => id === eventId),
      [event.eventId]: { ...event, ...prevScore }
    },
    prevLineScore: state.prevLineScore.filter(
      ({ eventId: id }) => id !== eventId
    )
  };
};

export const undoEventsScore = (state: SportsBook, data: EventSetScore[]) =>
  updateScore(state, data, undoEventScore);
