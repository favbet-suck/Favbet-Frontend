/* eslint-disable @typescript-eslint/no-require-imports */
import { act } from '@testing-library/react';
import { getEvents } from '../../../api/getEvents';
import {
  fetchEventsResp,
  lang,
  lineKey,
  serviceId,
  sportId
} from '../../../mocks';
import { sportsbookActions } from '../../actions';
import { normalizeEventsToShow } from '../../normalizers';

const { FETCH_EVENTS } = sportsbookActions;

jest.mock('@namespace/helpers', () => ({
  asyncAttempt: jest.fn().mockImplementation(async (fn, ...args) => {
    const result = await fn(...args);
    return [null, { result }];
  }),
  getSessionStorageValue: jest.fn().mockReturnValue(null),
  setSessionStorageValue: jest.fn(),
  removeSessionStorageItem: jest.fn(),
  getLocalStorageValue: jest.fn(),
  LOCAL_STORAGE_KEYS: {
    USER_SEGMENTS_FILTER: 'USER_SEGMENTS_FILTER'
  },
  SESSION_STORAGE_KEYS: {
    TRANSLATION_KEYS_SHOW: 'TRANSLATION_KEYS_SHOW'
  },
  ...jest.requireActual('@namespace/helpers/src/types/invertObjectSafely')
}));

jest.mock('../../../api/getEvents', () => ({
  getEvents: jest
    .fn()
    .mockReturnValue(require('../../../mocks').fetchEventsResp)
}));

jest.mock('../../normalizers', () => ({
  normalizeEvents: jest
    .fn()
    .mockReturnValue(require('../../../mocks').normalizedEventsResp),
  normalizeEventsToShow: jest.fn()
}));

describe('FETCH_EVENTS', () => {
  it('should call api', async () => {
    await act(() =>
      FETCH_EVENTS({
        lang,
        lineKey,
        serviceId,
        sportId,
        categoryIds: [],
        filterValue: {}
      })
    );

    expect(getEvents).toHaveBeenCalledWith({
      betType: undefined,
      categoryIds: [],
      lang,
      limit: 30,
      marginGroupId: undefined,
      offset: 0,
      serviceId,
      sportId
    });
  });

  it('should get response from api', async () => {
    await act(() =>
      FETCH_EVENTS({
        lang,
        lineKey,
        serviceId,
        sportId,
        categoryIds: [],
        filterValue: {}
      })
    );

    expect(getEvents).toHaveReturnedWith(fetchEventsResp);
  });

  it('should get response from api', async () => {
    await act(() =>
      FETCH_EVENTS({
        lang,
        lineKey,
        serviceId,
        sportId,
        categoryIds: [],
        filterValue: {}
      })
    );

    expect(getEvents).toHaveReturnedWith(fetchEventsResp);
  });

  it('should normalize response data from api', async () => {
    await act(() =>
      FETCH_EVENTS({
        lang,
        lineKey,
        serviceId,
        sportId,
        categoryIds: [],
        filterValue: {}
      })
    );

    expect(normalizeEventsToShow).toHaveBeenCalled();
  });
});
