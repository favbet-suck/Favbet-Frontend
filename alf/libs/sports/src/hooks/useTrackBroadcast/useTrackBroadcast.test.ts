import { renderHook } from '@testing-library/react';
import { LOG_ACTIONS, logAction } from '@namespace/analytics';
import { useSettingsStore } from '@namespace/cms';
import { useDeviceStore } from '@namespace/device';
import { useUserStore } from '@namespace/user/src/store';
import { useSportsbookStore } from '../../store';
import type { Event } from '../../store/types';
import { useGetBroadcastLogProvider } from '../useGetBroadcastLogProvider';
import { useTrackBroadcast } from './index';

jest.mock('@namespace/analytics', () => ({
  ...jest.requireActual('@namespace/analytics'),
  logAction: jest.fn()
}));

jest.mock('../useGetBroadcastLogProvider', () => ({
  useGetBroadcastLogProvider: jest.fn()
}));

describe('useTrackBroadcast', () => {
  beforeEach(() => {
    useUserStore.setState({ id: 111 });
  });

  it('should return function', () => {
    const { result } = renderHook(() => useTrackBroadcast({ eventId: 1 }));

    expect(typeof result.current).toBe('function');
  });

  it('should call useGetBroadcastLogProvider', () => {
    renderHook(() => useTrackBroadcast({ eventId: 1 }));

    expect(useGetBroadcastLogProvider).toHaveBeenCalled();
  });

  describe('returned track function', () => {
    it('should call logAction', () => {
      const { result } = renderHook(() => useTrackBroadcast({ eventId: 1 }));
      result.current?.();

      expect(logAction).toHaveBeenCalled();
    });

    it('should pass platform=web_desktop for desktop device', () => {
      useDeviceStore.setState({ isDesktopDevice: true });

      const { result } = renderHook(() => useTrackBroadcast({ eventId: 1 }));
      result.current?.();

      expect(logAction).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          platform: 'web_desktop'
        })
      );
    });
    it('should pass platform=web_mobile for mobile device', () => {
      useDeviceStore.setState({ isDesktopDevice: false });

      const { result } = renderHook(() => useTrackBroadcast({ eventId: 1 }));
      result.current?.();

      expect(logAction).toHaveBeenCalledWith(
        expect.anything(),
        expect.objectContaining({
          platform: 'web_mobile'
        })
      );
    });

    it('should pass a set of params to logAction', () => {
      useSettingsStore.setState({ siteConfig: { partnerId: 666 } });
      useSportsbookStore.setState({
        events: {
          1: {
            sportName: 'Soccer',
            categoryName: 'Ukraine',
            tournamentName: 'Premier League',
            eventName: 'Obolon - Veres'
          } as Event
        }
      });
      (useGetBroadcastLogProvider as jest.Mock).mockReturnValueOnce(
        'Sportradar'
      );
      useDeviceStore.setState({ isDesktopDevice: true });

      const { result } = renderHook(() => useTrackBroadcast({ eventId: 1 }));
      result.current?.();

      expect(logAction).toHaveBeenCalledWith(
        LOG_ACTIONS.SPORTS_BOOK_BROADCAST_VIEW,
        {
          partner_id: 666,
          user_id: 111,
          sport_name: 'Soccer',
          category_name: 'Ukraine',
          tournament_name: 'Premier League',
          event_name: 'Obolon - Veres',
          event_id: 1,
          platform: 'web_desktop',
          broadcast_provider: 'Sportradar'
        }
      );
    });
  });
});
