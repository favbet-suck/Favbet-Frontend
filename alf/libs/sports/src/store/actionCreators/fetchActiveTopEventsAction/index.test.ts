// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck todo fix all type errors
import { act } from '@testing-library/react';
import { getEvents } from '../../../api/getEvents';
import { MODE } from '../../../constants';
import { fetchEventsResp, lang } from '../../../mocks';
import { sportsbookActions } from '../../actions';
import { MockEventA } from '../../mocks/event';
import { setEvents } from '../../reducers/sports';

const { FETCH_ACTIVE_TOP_EVENTS } = sportsbookActions;

jest.mock('@namespace/helpers', () => ({
  asyncAttempt: jest.fn().mockImplementation(async (fn, ...args) => {
    const result = await fn(...args);
    return [null, { result }];
  }),
  getLocalStorageValue: jest.fn().mockReturnValue(null),
  LOCAL_STORAGE_KEYS: {
    COEF_TYPE: 'COEF_TYPE'
  },
  getSessionStorageValue: jest.fn().mockReturnValue(null),
  setSessionStorageValue: jest.fn(),
  removeSessionStorageItem: jest.fn(),
  SESSION_STORAGE_KEYS: {
    TRANSLATION_KEYS_SHOW: 'TRANSLATION_KEYS_SHOW'
  },
  ...jest.requireActual('@namespace/helpers/src/types/invertObjectSafely')
}));

jest.mock('../../reducers/sports', () => ({
  setEvents: jest.fn()
}));

jest.mock('../../../api/getEvents', () => ({
  getEvents: jest
    .fn()
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    .mockResolvedValue(require('../../../mocks').fetchEventsResp.result)
}));

describe('FETCH_ACTIVE_TOP_EVENTS', () => {
  it('should fetch events for tournaments', async () => {
    await act(() =>
      FETCH_ACTIVE_TOP_EVENTS({
        events: [],
        lang,
        lineKey: 'topEvents',
        serviceId: MODE.PRE_MATCH,
        source: 'tournaments',
        timeRange: '',
        tournaments: [
          {
            categoryName: 'Tournament',
            eventCount: 0,
            events: [],
            tournamentIsSummaries: false,
            tournamentName: 'Tournament A',
            tournamentWeigh: 1,
            categoryId: 964,
            serviceId: MODE.PRE_MATCH,
            sportId: 1,
            tournamentId: 17337
          }
        ]
      })
    );

    expect(getEvents).toHaveBeenCalledWith({
      lang,
      serviceId: MODE.PRE_MATCH,
      timeRange: undefined,
      tournamentsIds: [17337]
    });
  });

  it('should fetch events for events', async () => {
    await act(() =>
      FETCH_ACTIVE_TOP_EVENTS({
        events: [
          {
            ...MockEventA,
            eventId: 1234,
            serviceId: MODE.PRE_MATCH,
            sportId: 1
          }
        ],
        timeRange: '',
        lang,
        lineKey: 'topEvents',
        serviceId: MODE.PRE_MATCH,
        source: 'events',
        tournaments: []
      })
    );

    expect(getEvents).toHaveBeenCalledWith({
      lang,
      serviceId: MODE.PRE_MATCH,
      timeRange: undefined,
      eventIds: [1234]
    });
  });

  it('should update state for tournaments', async () => {
    await act(() =>
      FETCH_ACTIVE_TOP_EVENTS({
        events: [],
        lang,
        lineKey: 'topEvents',
        serviceId: MODE.PRE_MATCH,
        source: 'tournaments',
        timeRange: '',
        tournaments: [
          {
            categoryName: 'Tournament',
            eventCount: 0,
            events: [],
            tournamentIsSummaries: false,
            tournamentName: 'Tournament A',
            tournamentWeigh: 1,
            categoryId: 964,
            serviceId: MODE.PRE_MATCH,
            sportId: 1,
            tournamentId: 17337
          }
        ]
      })
    );

    expect(setEvents).toHaveBeenCalledWith({
      lineKey: 'topEvents',
      events: fetchEventsResp.result
    });
  });

  it('should update state for events', async () => {
    await act(() =>
      FETCH_ACTIVE_TOP_EVENTS({
        timeRange: '',
        events: [
          {
            ...MockEventA,
            eventId: 1234,
            serviceId: MODE.PRE_MATCH,
            sportId: 1
          }
        ],
        lang,
        lineKey: 'topEvents',
        serviceId: MODE.PRE_MATCH,
        source: 'events',
        tournaments: []
      })
    );

    expect(setEvents).toHaveBeenCalledWith({
      lineKey: 'topEvents',
      events: fetchEventsResp.result
    });
  });
});
