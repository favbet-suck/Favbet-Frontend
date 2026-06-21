/* eslint-disable @typescript-eslint/no-require-imports */
import { act } from '@testing-library/react';
import { getEvents } from '../../../api/getEvents';
import { fetchEventsResp, lang } from '../../../mocks';
import { sportsbookActions } from '../../actions';
import { setEvents } from '../../reducers/sports';

const { FETCH_LIST_OF_EVENTS } = sportsbookActions;

jest.mock('@namespace/helpers', () => ({
  asyncAttempt: jest.fn().mockImplementation(async (fn, ...args) => {
    const result = await fn(...args);
    return [null, { result }];
  }),
  getSessionStorageValue: jest.fn().mockReturnValue(null),
  setSessionStorageValue: jest.fn(),
  getLocalStorageValue: jest.fn(),
  removeSessionStorageItem: jest.fn(),
  SESSION_STORAGE_KEYS: {
    TRANSLATION_KEYS_SHOW: 'TRANSLATION_KEYS_SHOW'
  },
  LOCAL_STORAGE_KEYS: {},
  ...jest.requireActual('@namespace/helpers/src/types/invertObjectSafely')
}));

jest.mock('@namespace/layout', () => ({
  WRAPPER_TYPES: {
    PRE_MATCH_ROUTES_WRAPPER: 'PRE_MATCH_ROUTES_WRAPPER'
  }
}));

jest.mock('../../reducers/sports', () => ({
  setEvents: jest.fn()
}));

jest.mock('../../../api/getEvents', () => ({
  getEvents: jest
    .fn()
    .mockResolvedValue(require('../../../mocks').fetchEventsResp.result)
}));

describe('FETCH_LIST_OF_EVENTS', () => {
  it('should call get event api', async () => {
    await act(() =>
      FETCH_LIST_OF_EVENTS({
        eventIds: [36732723, 36732745, 36860277],
        lang,
        lineKey: 'favorites-0',
        serviceId: 0,
        tournaments: []
      })
    );

    expect(getEvents).toHaveBeenCalledWith({
      eventIds: [36732723, 36732745, 36860277],
      lang,
      serviceId: 0
    });
  });

  it('should set events after fetching', async () => {
    await act(() =>
      FETCH_LIST_OF_EVENTS({
        eventIds: [36732723, 36732745, 36860277],
        lang,
        lineKey: 'favorites-0',
        serviceId: 0,
        tournaments: []
      })
    );

    expect(setEvents).toHaveBeenCalledWith({
      lineKey: 'favorites-0',
      events: fetchEventsResp.result
    });
  });
});
