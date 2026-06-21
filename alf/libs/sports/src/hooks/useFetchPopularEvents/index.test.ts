import { renderHook } from '@testing-library/react';
import { useIsComponentStillOnItsPage } from '@namespace/cms';
import { sportsbookActions } from '../../store';
import { useFetchPopularEvents } from './index';

jest.mock('../../store', () => ({
  sportsbookActions: {
    FETCH_POPULAR_BETS_EVENTS: jest.fn()
  }
}));

jest.mock('@namespace/cms', () => ({
  useIsComponentStillOnItsPage: jest.fn()
}));

describe('useFetchPopularEvents', () => {
  const mockCheckIsComponentStillOnItsPage = jest.fn();
  const mockFetchPopularEvents = sportsbookActions.FETCH_POPULAR_BETS_EVENTS;

  beforeEach(() => {
    (useIsComponentStillOnItsPage as jest.Mock).mockReturnValue(
      mockCheckIsComponentStillOnItsPage
    );
  });

  it('should call FETCH_POPULAR_BETS_EVENTS with the correct parameters when sportId is provided', () => {
    mockCheckIsComponentStillOnItsPage.mockReturnValue(true);
    const props = { sportId: 123, lineKey: 'key1', categoryId: 456 };

    renderHook(() => useFetchPopularEvents(props));

    expect(mockFetchPopularEvents).toHaveBeenCalledWith({
      sportId: 123,
      lineKey: 'key1',
      lang: undefined,
      categoryId: 456,
      lineKeyRef: {
        current: 'key1'
      }
    });
  });

  it('should not call FETCH_POPULAR_BETS_EVENTS if the component is no longer active', () => {
    mockCheckIsComponentStillOnItsPage.mockReturnValue(false);
    const props = { sportId: 123, lineKey: 'key3', categoryId: 101112 };

    renderHook(() => useFetchPopularEvents(props));

    expect(mockFetchPopularEvents).not.toHaveBeenCalled();
  });
});
