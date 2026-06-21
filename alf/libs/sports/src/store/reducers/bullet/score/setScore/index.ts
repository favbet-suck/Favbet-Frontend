import { SPORT_IDS_SUPPORTED_BY_SET_SCORE } from '../../../../../constants';
import type { EventSetScore, Scoreboard, SportsBook } from '../../../../types';
import type { UpdateScoreHandler } from '../types';
import { updateScore } from '../utils';
import { getScoreForSport } from './helpers/getters';
import { modifyByResultTypeData, modifyTotalData } from './helpers/modifiers';
import { buildEventTotalResult } from './total';

const setEventScore: UpdateScoreHandler = (
  state,
  { eventId, resultTypeId, scopeId, value, participantId }: EventSetScore
) => {
  const eventToUpdate = state.events[eventId];

  if (
    !eventToUpdate ||
    !SPORT_IDS_SUPPORTED_BY_SET_SCORE.includes(eventToUpdate.sportId)
  ) {
    return state;
  }

  const participantIdx = eventToUpdate.participants.findIndex(
    (participant) => participant.participantId === participantId
  );

  if (participantIdx === -1) {
    return state;
  }

  const participants = eventToUpdate.participants.map((p) => ({ ...p }));
  const scoreboard = (eventToUpdate.scoreboard || {}) as Scoreboard;

  const number = participantIdx + 1;

  const { byResultType = [], total = [] } = scoreboard;

  scoreboard.byResultType = modifyByResultTypeData(
    byResultType,
    resultTypeId,
    scopeId,
    number,
    value
  );

  scoreboard.total = modifyTotalData(total, scopeId, number, value);

  const { sportId } = eventToUpdate;

  const scores = getScoreForSport(
    scoreboard.byResultType,
    scoreboard.total,
    sportId,
    1,
    2
  );

  const eventResultTotal = buildEventTotalResult(
    scores,
    sportId,
    scoreboard.byResultType,
    resultTypeId
  );

  const event = {
    ...eventToUpdate,
    scoreboard,
    participants,
    eventResultTotal
  };

  return {
    events: { ...state.events, [event.eventId]: event },
    prevLineScore: [
      ...state.prevLineScore.filter(({ eventId: id }) => eventId !== id),
      {
        eventId,
        eventResultTotal,
        scoreboard
      }
    ]
  };
};

export const setEventsScore = (state: SportsBook, data: EventSetScore[] = []) =>
  updateScore(state, data, setEventScore);
