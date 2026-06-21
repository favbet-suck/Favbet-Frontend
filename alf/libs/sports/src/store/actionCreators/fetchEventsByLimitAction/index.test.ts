/* eslint-disable @typescript-eslint/no-require-imports */
import { act } from '@testing-library/react';
import { getEvents } from '../../../api/getEvents';
import { fetchEventsResp, lineKey } from '../../../mocks';
import { sportsbookActions } from '../../actions';
import { addEvents } from '../../reducers/sports';

const { FETCH_EVENTS_BY_LIMIT } = sportsbookActions;

jest.mock('@namespace/helpers', () => ({
  asyncAttempt: jest.fn().mockImplementation(async (fn, ...args) => {
    const result = await fn(...args);
    return [null, { result }];
  }),
  getSessionStorageValue: jest.fn().mockReturnValue(null),
  setSessionStorageValue: jest.fn(),
  removeSessionStorageItem: jest.fn(),
  getLocalStorageValue: jest.fn(),
  SESSION_STORAGE_KEYS: {
    TRANSLATION_KEYS_SHOW: 'TRANSLATION_KEYS_SHOW'
  },
  LOCAL_STORAGE_KEYS: {
    USER_SEGMENTS_FILTER: 'USER_SEGMENTS_FILTER'
  },
  ...jest.requireActual('@namespace/helpers/src/types/invertObjectSafely')
}));

jest.mock('../../reducers/sports', () => ({
  addEvents: jest.fn()
}));

jest.mock('../../../api/getEvents', () => ({
  getEvents: jest
    .fn()
    .mockResolvedValue(require('../../../mocks').fetchEventsResp.result)
}));

describe('FETCH_EVENTS_BY_LIMIT', () => {
  it('should call get event api', async () => {
    await act(() =>
      FETCH_EVENTS_BY_LIMIT({
        betType: undefined,
        categoryIds: [],
        filterValue: { timeRange: 360, tzDiff: 7200 },
        lang: 'en',
        limit: 30,
        lineKey,
        offset: 30,
        serviceId: 0,
        sportId: 1,
        tournamentsIds: []
      })
    );

    expect(getEvents).toHaveBeenCalledWith({
      betType: undefined,
      categoryIds: [],
      lang: 'en',
      limit: 30,
      offset: 30,
      serviceId: 0,
      sportId: 1,
      timeRange: 360,
      tzDiff: 7200
    });
  });

  it('should call add events function', async () => {
    await act(() =>
      FETCH_EVENTS_BY_LIMIT({
        betType: undefined,
        categoryIds: [],
        filterValue: { timeRange: 360, tzDiff: 7200 },
        lang: 'en',
        limit: 30,
        lineKey,
        offset: 30,
        serviceId: 0,
        sportId: 1,
        tournamentsIds: []
      })
    );

    expect(addEvents).toHaveBeenCalledWith({
      events: fetchEventsResp.result,
      lineKey,
      limit: 30
    });
  });
});
