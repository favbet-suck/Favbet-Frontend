import * as react from 'react';
import { renderHook } from '@testing-library/react';
import { useIsComponentStillOnItsPage } from '@namespace/cms';
import { useI18n } from '@namespace/i18n';
import {
  sportsbookActions,
  useLineField,
  useSportsbookStore
} from '../../store';
import { useFetchEventsFilter } from '../useFetchEventsFilter';
import { useFetchEvents } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));
jest.mock('@namespace/i18n');
jest.mock('../../store', () => ({
  ...jest.requireActual('../../store'),
  useLineField: jest.fn(),
  useSportsbookStore: jest.fn(),
  sportsbookActions: {
    FETCH_EVENTS: jest.fn(),
    FETCH_EVENTS_BY_LIMIT: jest.fn(),
    SET_IS_LINE_CACHED: jest.fn()
  }
}));
jest.mock('../useFetchEventsFilter');
jest.mock('@namespace/helpers', () => ({
  ...jest.requireActual('@namespace/helpers'),
  useShallowMemo: jest.fn(),
  getCountryIdFromCookie: jest.fn().mockReturnValue(null),
  getLocalStorageValue: jest.fn().mockReturnValue(null),
  getSessionStorageValue: jest.fn().mockReturnValue(null),
  setSessionStorageValue: jest.fn(),
  removeSessionStorageItem: jest.fn()
}));
jest.mock('@namespace/cms');
jest.mock('@namespace/user');

describe('useFetchEvents', () => {
  beforeEach(() => {
    jest.spyOn(react, 'useContext').mockReturnValueOnce([
      {
        marginGroupId: 'mockMarginGroupId'
      }
    ]);

    (useI18n as jest.Mock).mockReturnValue({
      language: 'en',
      timezone: 'UTC'
    });

    (useSportsbookStore as unknown as jest.Mock).mockReturnValue({
      categories: [],
      tournaments: []
    });

    (useLineField as jest.Mock).mockReturnValue(0);
    (useFetchEventsFilter as jest.Mock).mockReturnValue('mockFilter');
    (useIsComponentStillOnItsPage as jest.Mock).mockReturnValue(() => true);
  });

  test('should initialize with default states', () => {
    const { result } = renderHook(() =>
      useFetchEvents({
        lineKey: 'mockLineKey',
        serviceId: 0,
        sportId: 1,
        initialEventsLimit: 50,
        moreEventsLimit: 20,
        filter: null,
        categoryIds: [],
        tournamentsIds: []
      })
    );

    expect(result.current.isEventsLoading).toBe(true);
    expect(result.current.isLoadingMore).toBe(false);
  });

  test('should fetch events on initialization', () => {
    renderHook(() =>
      useFetchEvents({
        lineKey: 'mockLineKey',
        serviceId: 1,
        sportId: 1,
        initialEventsLimit: 50,
        moreEventsLimit: 20,
        filter: null,
        categoryIds: [1],
        tournamentsIds: [1]
      })
    );

    expect(sportsbookActions.FETCH_EVENTS).toHaveBeenCalled();
  });

  test('should update loading states when loading more events', () => {
    const { result } = renderHook(() =>
      useFetchEvents({
        lineKey: 'mockLineKey',
        serviceId: 1,
        sportId: 1,
        initialEventsLimit: 50,
        moreEventsLimit: 20,
        filter: null,
        categoryIds: [1],
        tournamentsIds: [1]
      })
    );

    result.current.loadMoreEvents();

    expect(result.current.isLoadingMore).toBe(false);
    expect(sportsbookActions.FETCH_EVENTS_BY_LIMIT).toHaveBeenCalled();
  });
});
