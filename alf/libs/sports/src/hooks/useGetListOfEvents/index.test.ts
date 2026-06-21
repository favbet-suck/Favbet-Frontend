import { act, renderHook } from '@testing-library/react';
import { type ServiceId, sportsbookActions } from '../../store';
import { useGetListOfEvents } from './index';

jest.mock('@namespace/i18n', () => ({
  useI18n: () => ({
    language: 'en'
  })
}));

jest.mock('../../store', () => ({
  ...jest.requireActual('../../store'),
  sportsbookActions: {
    FETCH_LIST_OF_EVENTS: jest.fn().mockResolvedValue(undefined)
  }
}));

const mockParams = {
  eventIds: [1, 2],
  serviceId: 1 as ServiceId,
  lineKey: 'line1',
  tournaments: []
};

describe('useGetListOfEvents', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should initialize isLoading as true', () => {
    const { result } = renderHook(() => useGetListOfEvents());

    expect(result.current.isLoading).toBe(true);
  });

  it('should return fetchEvents as a function', () => {
    const { result } = renderHook(() => useGetListOfEvents());

    expect(typeof result.current.fetchEvents).toBe('function');
  });

  it('should call FETCH_LIST_OF_EVENTS with params and lang', async () => {
    const { result } = renderHook(() => useGetListOfEvents());

    await act(async () => {
      await result.current.fetchEvents(mockParams);
    });

    expect(sportsbookActions.FETCH_LIST_OF_EVENTS).toHaveBeenCalledWith({
      ...mockParams,
      lang: 'en'
    });
  });

  it('should set isLoading to false after fetchEvents is called', async () => {
    const { result } = renderHook(() => useGetListOfEvents());

    await act(async () => {
      await result.current.fetchEvents(mockParams);
    });

    expect(result.current.isLoading).toBe(false);
  });

  it('should call FETCH_LIST_OF_EVENTS only once per fetchEvents call', async () => {
    const { result } = renderHook(() => useGetListOfEvents());

    await act(async () => {
      await result.current.fetchEvents(mockParams);
    });

    expect(sportsbookActions.FETCH_LIST_OF_EVENTS).toHaveBeenCalledTimes(1);
  });

  it('should keep isLoading false on subsequent fetchEvents calls', async () => {
    const { result } = renderHook(() => useGetListOfEvents());

    await act(async () => {
      await result.current.fetchEvents(mockParams);
    });

    await act(async () => {
      await result.current.fetchEvents(mockParams);
    });

    expect(result.current.isLoading).toBe(false);
  });
});
