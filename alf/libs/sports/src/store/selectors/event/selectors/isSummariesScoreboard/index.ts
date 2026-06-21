import { path } from 'ramda';
import { shallow } from 'zustand/shallow';
import { getIsSummariesScoreboard } from '../../../../../utils';
import { createSbSelector, useSportsbookSelector } from '../../../../store';
import type { EventId } from '../../../../types';

export const selectIsSummariesScoreboard = (eventId: EventId) =>
  createSbSelector(
    path(['events', eventId, 'scoreboard']),
    getIsSummariesScoreboard
  );

export const useIsSummariesScoreboard = (eventId: EventId) =>
  useSportsbookSelector(selectIsSummariesScoreboard, [eventId], shallow);
