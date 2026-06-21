import { renderHook } from '@testing-library/react';
import { notificationCenterActions } from '../../store';
import { useNotificationsInitialData } from './index';

jest.mock('../../store', () => ({
  notificationCenterActions: {
    FETCH_NOTIFICATIONS_INITIAL_DATA: jest.fn()
  }
}));

const mockFetchNotificationsInitialData =
  notificationCenterActions.FETCH_NOTIFICATIONS_INITIAL_DATA as jest.Mock;

describe('useNotificationsInitialData', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should call FETCH_NOTIFICATIONS_INITIAL_DATA on mount', () => {
    renderHook(() => useNotificationsInitialData());

    expect(mockFetchNotificationsInitialData).toHaveBeenCalledTimes(1);
  });

  it('should return null', () => {
    const { result } = renderHook(() => useNotificationsInitialData());

    expect(result.current).toBe(null);
  });
});
