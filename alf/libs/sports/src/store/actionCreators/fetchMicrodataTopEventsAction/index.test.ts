/* eslint-disable @typescript-eslint/no-require-imports */
import { act } from '@testing-library/react';
import { pick } from 'ramda';
import { getEvents } from '../../../api/getEvents';
import {
  fetchEventsResp,
  lang,
  lineKey,
  normalizedEventsResp,
  serviceId,
  stateEvents
} from '../../../mocks';
import { sportsbookActions } from '../../actions';
import { normalizeEvents, normalizeEventsToShow } from '../../normalizers';
import { useSportsbookStore } from '../../store';
import { Event } from '../../types/event';

const { FETCH_MICRODATA_TOP_EVENTS } = sportsbookActions;

jest.mock('@namespace/helpers', () => ({
  asyncAttempt: jest.fn().mockImplementation(async (fn, ...args) => {
    const result = await fn(...args);
    return [null, { result }];
  }),
  getSessionStorageValue: jest.fn().mockReturnValue(null),
  getLocalStorageValue: jest.fn(),
  setSessionStorageValue: jest.fn(),
  removeSessionStorageItem: jest.fn(),
  SESSION_STORAGE_KEYS: {
    TRANSLATION_KEYS_SHOW: 'TRANSLATION_KEYS_SHOW'
  },
  LOCAL_STORAGE_KEYS: {
    USER_SEGMENTS_FILTER: 'userSegmentsFilterKey'
  },
  ...jest.requireActual('@namespace/helpers/src/types/invertObjectSafely')
}));

jest.mock('../../normalizers', () => ({
  normalizeEvents: jest
    .fn()
    .mockReturnValue(require('../../../mocks').normalizedEventsResp),
  normalizeEventsToShow: jest.fn()
}));

jest.mock('../../../api/getEvents', () => ({
  getEvents: jest
    .fn()
    .mockResolvedValue(require('../../../mocks').fetchEventsResp.result)
}));

const events = [{ eventId: 1 }] as Event[];

describe('FETCH_MICRODATA_TOP_EVENTS', () => {
  it('should call get events api', async () => {
    await act(() =>
      FETCH_MICRODATA_TOP_EVENTS({
        events,
        tournaments: [],
        serviceId,
        lang,
        lineKey
      })
    );

    expect(getEvents).toHaveBeenCalledWith({
      lang,
      serviceId,
      eventIds: [1],
      tournamentsIds: []
    });
  });

  it('events should be normalized after fetching', async () => {
    await act(() =>
      FETCH_MICRODATA_TOP_EVENTS({
        events,
        tournaments: [],
        serviceId,
        lang,
        lineKey
      })
    );

    expect(normalizeEvents).toHaveBeenCalledWith(fetchEventsResp.result);
  });

  it('normalize events should return needed data', async () => {
    await act(() =>
      FETCH_MICRODATA_TOP_EVENTS({
        events,
        tournaments: [],
        serviceId,
        lang,
        lineKey
      })
    );

    expect(normalizeEvents).toHaveReturnedWith(normalizedEventsResp);
  });

  it('normalizeEventsToShow should be called', async () => {
    await act(() =>
      FETCH_MICRODATA_TOP_EVENTS({
        events,
        tournaments: [],
        serviceId,
        lang,
        lineKey
      })
    );

    expect(normalizeEventsToShow).toHaveBeenCalled();
  });

  it('state should be updated after fetching', async () => {
    await act(() =>
      FETCH_MICRODATA_TOP_EVENTS({
        events,
        tournaments: [],
        serviceId,
        lang,
        lineKey
      })
    );
    const store = useSportsbookStore.getState();

    expect(
      pick(['events', 'isEventsLoaded', 'markets', 'lines', 'outcomes'], store)
    ).toStrictEqual(stateEvents);
  });
});
