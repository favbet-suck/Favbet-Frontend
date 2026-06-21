import { act, renderHook } from '@testing-library/react';
import { useAddSearchParams, useSearchParams } from '@namespace/router';
import { useEventsTimeFilter } from './index';

jest.mock('@namespace/i18n', () => ({
  ...jest.requireActual('@namespace/i18n'),
  useI18n: jest.fn().mockReturnValue({
    f: {
      getFormats: jest.fn()
    }
  })
}));

jest.mock('@namespace/router', () => ({
  useSearchParams: jest.fn(),
  useAddSearchParams: jest.fn()
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn().mockImplementation(() => [
    {
      sportsBook: { isUrlTimeFilter: true }
    }
  ])
}));

describe('useEventsTimeFilter', () => {
  const mockAddSearchParams = jest.fn();
  const mockUseSearchParams = jest.fn(() => ({ timeFilter: null }));

  beforeEach(() => {
    (useAddSearchParams as jest.Mock).mockReturnValue(mockAddSearchParams);
    (useSearchParams as jest.Mock).mockReturnValue(mockUseSearchParams());
  });

  it('should initialize filter with initialFilter NEXT_MORNING_FILTER', () => {
    const { result } = renderHook(() =>
      useEventsTimeFilter({
        initialFilter: { NEXT_MORNING_FILTER: true },
        filterConfig: { days: [], hours: [] },
        isUrlTimeFilterByLine: true
      })
    );

    expect(result.current.filter).toEqual({
      NEXT_MORNING_FILTER: true
    });
  });

  it('should initialize filter with initialFilter TODAY_FILTER', () => {
    const { result } = renderHook(() =>
      useEventsTimeFilter({
        initialFilter: { TODAY_FILTER: true },
        filterConfig: { days: [1], hours: [] },
        isUrlTimeFilterByLine: true
      })
    );

    expect(result.current.filter).toEqual({ TODAY_FILTER: true });
  });

  it('should initialize filter with starting soon filter', () => {
    const { result } = renderHook(() =>
      useEventsTimeFilter({
        initialFilter: { STARTINGSOON_FILTER: true },
        filterConfig: { hours: [3], days: [] },
        isUrlTimeFilterByLine: true
      })
    );

    expect(result.current.filter).toEqual({ STARTINGSOON_FILTER: true });
  });

  it('should update URL parameters when handleSetFilter is called', () => {
    const { result } = renderHook(() =>
      useEventsTimeFilter({
        initialFilter: {},
        filterConfig: {
          days: [],
          hours: []
        },
        isUrlTimeFilterByLine: true
      })
    );

    act(() => {
      result.current.setFilter({ customFilter: true });
    });

    expect(mockAddSearchParams).toHaveBeenCalledWith({
      timeFilter: JSON.stringify({ customFilter: true })
    });
  });

  it('should update filter state when handleSetFilter is called and URL time filter is disabled', () => {
    const { result } = renderHook(() =>
      useEventsTimeFilter({
        initialFilter: {},
        filterConfig: { days: [], hours: [] },
        isUrlTimeFilterByLine: false
      })
    );

    act(() => {
      result.current.setFilter({ customFilter: true });
    });

    expect(result.current.filter).toEqual({ customFilter: true });
  });

  it('should reset filter when timeFilter param changes', () => {
    (useSearchParams as jest.Mock).mockReturnValueOnce({
      timeFilter: JSON.stringify({ resetFilter: true })
    });

    const { result } = renderHook(() =>
      useEventsTimeFilter({
        initialFilter: { resetFilter: true },
        filterConfig: { days: [], hours: [] },
        isUrlTimeFilterByLine: true
      })
    );

    expect(result.current.filter).toEqual({ resetFilter: true });
  });
});
