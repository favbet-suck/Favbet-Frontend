import { act, renderHook } from '@testing-library/react';
import {
  initialState,
  notificationCenterActions,
  useNotificationCenterStore
} from '../../store';
import { useFetchNotificationsList } from './index';

jest.mock('../../store', () => ({
  ...jest.requireActual('../../store'),
  notificationCenterActions: {
    FETCH_NOTIFICATIONS_LIST: jest.fn()
  }
}));

const mockFetchNotificationsList =
  notificationCenterActions.FETCH_NOTIFICATIONS_LIST as jest.Mock;

describe('useFetchNotificationsList', () => {
  beforeEach(() => {
    useNotificationCenterStore.setState(initialState);
    jest.clearAllMocks();
  });

  it('should return loadMore function and requestError state', () => {
    const { result } = renderHook(() => useFetchNotificationsList());

    expect(result.current.loadMore).toBeInstanceOf(Function);
    expect(result.current.requestError).toBe(false);
  });

  it('should not load notifications when isLoadingNotifications is true', async () => {
    useNotificationCenterStore.setState({
      isLoadingNotifications: true,
      hasNotifications: true,
      notificationsPagination: { limit: 30, hasMoreNotifications: true }
    });

    const { result } = renderHook(() => useFetchNotificationsList());

    await act(async () => {
      await result.current.loadMore();
    });

    expect(mockFetchNotificationsList).not.toHaveBeenCalled();
  });

  it('should not load notifications when hasNotifications is false', async () => {
    useNotificationCenterStore.setState({
      hasNotifications: false,
      notificationsPagination: { limit: 30, hasMoreNotifications: true }
    });

    const { result } = renderHook(() => useFetchNotificationsList());

    await act(async () => {
      await result.current.loadMore();
    });

    expect(mockFetchNotificationsList).not.toHaveBeenCalled();
  });

  it('should not load notifications when hasMoreNotifications is false', async () => {
    useNotificationCenterStore.setState({
      hasNotifications: true,
      notificationsPagination: { limit: 30, hasMoreNotifications: false }
    });

    const { result } = renderHook(() => useFetchNotificationsList());

    await act(async () => {
      await result.current.loadMore();
    });

    expect(mockFetchNotificationsList).not.toHaveBeenCalled();
  });

  it('should load notifications with correct pagination when conditions are met', async () => {
    const notifications = [
      {
        notificationId: 1,
        date: 1,
        notificationText: 'notification text',
        category: 'bonus' as const,
        importance: '',
        messageId: 1,
        notificationUrl: null
      },
      {
        notificationId: 2,
        date: 2,
        notificationText: 'notification text',
        category: 'bonus' as const,
        importance: '',
        messageId: 2,
        notificationUrl: null
      }
    ];

    useNotificationCenterStore.setState({
      hasNotifications: true,
      notifications,
      notificationsPagination: { limit: 30, hasMoreNotifications: true }
    });

    mockFetchNotificationsList.mockResolvedValue({});

    const { result } = renderHook(() => useFetchNotificationsList());

    await act(async () => {
      await result.current.loadMore();
    });

    expect(mockFetchNotificationsList).toHaveBeenCalledWith({
      pagination: { limit: 30, lastId: 2 }
    });
  });

  it('should handle requestError state correctly', async () => {
    useNotificationCenterStore.setState({
      hasNotifications: true,
      notifications: [],
      notificationsPagination: { limit: 30, hasMoreNotifications: true }
    });

    const { result } = renderHook(() => useFetchNotificationsList());

    mockFetchNotificationsList.mockResolvedValue({});

    await act(async () => {
      await result.current.loadMore();
    });

    expect(result.current.requestError).toBe(false);

    mockFetchNotificationsList.mockRejectedValueOnce(new Error('API Error'));

    await act(async () => {
      await result.current.loadMore();
    });

    expect(result.current.requestError).toBe(true);
  });

  it('should set requestError to true on failed load', async () => {
    useNotificationCenterStore.setState({
      hasNotifications: true,
      notifications: [],
      notificationsPagination: { limit: 30, hasMoreNotifications: true }
    });

    const error = new Error('API Error');
    mockFetchNotificationsList.mockRejectedValue(error);

    const consoleSpy = jest.spyOn(console, 'error').mockImplementation();

    const { result } = renderHook(() => useFetchNotificationsList());

    await act(async () => {
      await result.current.loadMore();
    });

    expect(result.current.requestError).toBe(true);
    expect(consoleSpy).toHaveBeenCalledWith(error);

    consoleSpy.mockRestore();
  });

  it('should automatically load notifications when notifications.length < limit and no requestError', async () => {
    useNotificationCenterStore.setState({
      hasNotifications: true,
      notifications: [
        {
          notificationId: 1,
          date: 1,
          notificationText: 'notification text',
          category: 'bonus' as const,
          importance: '',
          messageId: 1,
          notificationUrl: null
        }
      ],
      notificationsPagination: { limit: 30, hasMoreNotifications: true }
    });

    mockFetchNotificationsList.mockResolvedValue({});

    renderHook(() => useFetchNotificationsList());

    await act(async () => {
      // Wait for useEffect to trigger
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(mockFetchNotificationsList).toHaveBeenCalledWith({
      pagination: { limit: 30, lastId: 1 }
    });
  });

  it('should not automatically load when notifications.length >= limit', async () => {
    const notifications = Array.from({ length: 30 }, (_, i) => ({
      notificationId: i + 1,
      date: i + 1,
      notificationText: 'notification text',
      category: 'bonus' as const,
      importance: '',
      messageId: i + 1,
      notificationUrl: null
    }));

    useNotificationCenterStore.setState({
      hasNotifications: true,
      notifications,
      notificationsPagination: { limit: 30, hasMoreNotifications: true }
    });

    mockFetchNotificationsList.mockResolvedValue({});

    renderHook(() => useFetchNotificationsList());

    await act(async () => {
      // Wait for useEffect to trigger
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(mockFetchNotificationsList).not.toHaveBeenCalled();
  });

  it('should not automatically load when requestError is true', async () => {
    useNotificationCenterStore.setState({
      hasNotifications: true,
      notifications: [],
      notificationsPagination: { limit: 30, hasMoreNotifications: true }
    });

    // First trigger an error to set requestError to true
    mockFetchNotificationsList.mockRejectedValueOnce(new Error('API Error'));

    const { result } = renderHook(() => useFetchNotificationsList());

    // Trigger error first
    await act(async () => {
      await result.current.loadMore();
    });

    expect(result.current.requestError).toBe(true);

    // Clear the mock call count
    mockFetchNotificationsList.mockClear();

    // Now test that useEffect doesn't trigger when requestError is true
    mockFetchNotificationsList.mockResolvedValue({});

    await act(async () => {
      // Wait for useEffect to trigger
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    // Should not have been called again since requestError is true
    expect(mockFetchNotificationsList).not.toHaveBeenCalled();
  });

  it('should update when store state changes', async () => {
    const { result, rerender } = renderHook(() => useFetchNotificationsList());

    expect(result.current.requestError).toBe(false);

    // Update store state
    useNotificationCenterStore.setState({
      hasNotifications: true,
      notifications: [],
      notificationsPagination: { limit: 30, hasMoreNotifications: true }
    });

    rerender();

    expect(result.current.requestError).toBe(false);
  });
});
