import { useContext } from 'react';
import { act, renderHook } from '@testing-library/react';
import { SiteSettingsContext, useSportsSettings } from '@namespace/cms';
import { userActions, useUserStore } from '@namespace/user/src/store';
import { useWidgetStore } from '@namespace/widget';
import { useEventFields } from '../../store';
import type { Event } from '../../store/types';
import { useVideoStreamInfo } from '../useVideoStreamInfo';
import { useVideoStream } from './index';

const { CHECK_IS_VIDEO_AVAILABLE } = jest.mocked(userActions);

jest.mock('@namespace/cms', () => ({
  ...jest.requireActual('@namespace/cms'),
  useSportsSettings: jest.fn(() => ({
    showTwitchInNewTab: true
  })),
  useGeneralRoutes: jest.fn(() => ({
    broadcastSourceUrl: 'broadcastSourceUrlMock'
  }))
}));

jest.mock('@namespace/i18n', () => ({
  ...jest.requireActual('@namespace/i18n'),
  useI18n: jest.fn(() => ({ language: 'en' }))
}));

jest.mock('@namespace/device', () => ({
  ...jest.requireActual('@namespace/device'),
  useDeviceStore: jest.fn(() => ({ isDesktopDevice: true }))
}));

jest.mock('../useVideoStreamInfo', () => ({
  useVideoStreamInfo: jest.fn(() => ({
    isShowVideo: true,
    isVideoFree: true,
    streamType: 'TWITCH',
    streamPlayerType: 'PLAYER_TYPE'
  }))
}));

jest.mock('./hooks/useRedirectToLogin', () => ({
  useRedirectToLogin: jest.fn(() => jest.fn(() => true))
}));

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn()
}));

jest.mock('../../store', () => ({
  ...jest.requireActual('../../store'),
  useEventFields: jest.fn(() => ({
    broadcast: 'broadcastMock',
    eventTv: { countries: [1, 2, 3] },
    eventBroadcastUrl: 'eventBroadcastUrlMock',
    streamUrl: 'streamUrlMock'
  })),
  sportsbookActions: {
    FETCH_BROADCAST_SOURCE_URL: jest.fn(),
    FETCH_FAVTV_EVENT_STREAM: jest.fn(),
    SET_EVENT_DATA: jest.fn()
  }
}));

describe('useVideoStream', () => {
  beforeEach(() => {
    jest.mocked(useContext).mockImplementation((context) => {
      if (context === SiteSettingsContext) {
        return [{ siteConfig: { partnerId: 'partnerIdMock' } }];
      }

      return [];
    });

    useWidgetStore.setState({ parentHostname: 'parentMock' });
    useUserStore.setState({ id: 1, countryId: 1, role: 'USER' });
    CHECK_IS_VIDEO_AVAILABLE.mockResolvedValue(true);
  });

  it('should initialize with default values', () => {
    const { result } = renderHook(() =>
      useVideoStream(123, { type: null, opened: false }, jest.fn(), true)
    );

    expect(result.current.isReady).toBe(false);
    expect(result.current.streamPlayerType).toBe('PLAYER_TYPE');
    expect(result.current.isShowVideo).toBe(true);
    expect(result.current.isVideoFree).toBe(true);
  });

  it('should expand video and handle Twitch stream type', async () => {
    const setTabStateMock = jest.fn();
    jest.mocked(useSportsSettings).mockReturnValue({
      showTwitchInNewTab: false
    });

    const { result } = renderHook(() =>
      useVideoStream(123, { type: null, opened: false }, setTabStateMock, true)
    );

    await act(async () => {
      await result.current.expandVideo();
    });

    expect(setTabStateMock).toHaveBeenCalledWith({
      type: 'video',
      opened: true
    });
    expect(result.current.isReady).toBe(true);
  });

  it('should display error when video is not available for the country', async () => {
    jest.mocked(useEventFields).mockReturnValue({
      broadcast: 'broadcastMock',
      eventTv: { countries: [] },
      eventBroadcastUrl: 'eventBroadcastUrlMock',
      streamUrl: 'streamUrlMock'
    } as unknown as Event);
    jest.mocked(useVideoStreamInfo).mockReturnValueOnce({
      isShowVideo: true,
      isVideoFree: true,
      streamType: 'FAVTV',
      streamPlayerType: 'PLAYER_TYPE'
    });

    const setTabStateMock = jest.fn();
    const { result } = renderHook(() =>
      useVideoStream(123, { type: null, opened: false }, setTabStateMock, true)
    );

    await act(async () => {
      await result.current.expandVideo();
    });

    expect(result.current.errorMessage).toBe(
      'sportsbook.events.stream.noCountry'
    );
  });

  it('should open Twitch in a new tab when enabled', async () => {
    const openWindowMock = jest.fn();
    Object.defineProperty(window, 'open', {
      value: openWindowMock,
      writable: true
    });
    jest.mocked(useSportsSettings).mockReturnValue({
      showTwitchInNewTab: true
    });
    jest.mocked(useVideoStreamInfo).mockReturnValueOnce({
      isShowVideo: true,
      isVideoFree: true,
      streamType: 'TWITCH',
      streamPlayerType: 'PLAYER_TYPE'
    });

    const setTabStateMock = jest.fn();
    const { result } = renderHook(() =>
      useVideoStream(123, { type: null, opened: false }, setTabStateMock, true)
    );

    await act(async () => {
      await result.current.expandVideo();
    });

    expect(openWindowMock).toHaveBeenCalled();
  });

  it('should handle errors during video expansion', async () => {
    jest.mocked(useVideoStreamInfo).mockReturnValueOnce({
      isShowVideo: true,
      isVideoFree: false,
      streamType: 'BROADCAST',
      streamPlayerType: 'PLAYER_TYPE'
    });

    CHECK_IS_VIDEO_AVAILABLE.mockRejectedValue({ errorCode: 'unknownError' });

    const setTabStateMock = jest.fn();
    const { result } = renderHook(() =>
      useVideoStream(123, { type: null, opened: false }, setTabStateMock, true)
    );

    await act(async () => {
      await result.current.expandVideo();
    });

    expect(result.current.errorMessage).toBe('unknownError');
  });
});
