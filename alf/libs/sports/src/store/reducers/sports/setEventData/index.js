import { lensPath, mergeLeft, over } from 'ramda';
import { useSportsbookStore } from '../../../store';

const { setState } = useSportsbookStore;

export const setEventData = (eventId, data) =>
  setState(over(lensPath(['events', eventId]), mergeLeft(data)));
