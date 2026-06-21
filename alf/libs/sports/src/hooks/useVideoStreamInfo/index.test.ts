import { useSportsSettings } from '@namespace/cms';
import { STREAM_PLAYER_TYPE, STREAM_TYPE } from '@namespace/common';
import { MODE } from '../../constants';
import { useEventFields } from '../../store';
import { useIsBroadcastEnabledForSport } from '../useIsBroadcastEnabledForSport';
import { useVideoStreamInfo } from './index';

jest.mock('@namespace/cms', () => ({
  useSportsSettings: jest.fn()
}));
jest.mock('../../store', () => ({
  useEventFields: jest.fn()
}));
jest.mock('../useIsBroadcastEnabledForSport', () => ({
  useIsBroadcastEnabledForSport: jest.fn()
}));

describe('useVideoStreamInfo', () => {
  it('should return correct values for broadcast stream type', () => {
    (useSportsSettings as jest.Mock).mockReturnValue({
      showPaidVideos: true,
      isShowVideo: true
    });
    (useEventFields as jest.Mock).mockReturnValue({
      broadcast: true,
      eventBroadcastUrl: null,
      sportId: 1,
      eventTv: null,
      serviceId: MODE.IN_PLAY
    });
    (useIsBroadcastEnabledForSport as jest.Mock).mockReturnValue(false);

    const result = useVideoStreamInfo({ eventId: 123 });

    expect(result).toEqual({
      isShowVideo: true,
      isVideoFree: false,
      streamType: STREAM_TYPE.BROADCAST,
      streamPlayerType: STREAM_PLAYER_TYPE.PLAYER
    });
  });

  it('should return correct values for Twitch stream type', () => {
    (useSportsSettings as jest.Mock).mockReturnValue({
      showPaidVideos: true,
      isShowVideo: true
    });
    (useEventFields as jest.Mock).mockReturnValue({
      broadcast: null,
      eventBroadcastUrl: 'http://example.com',
      sportId: 1,
      eventTv: null,
      serviceId: MODE.IN_PLAY
    });
    (useIsBroadcastEnabledForSport as jest.Mock).mockReturnValue(true);

    const result = useVideoStreamInfo({ eventId: 123 });

    expect(result).toEqual({
      isShowVideo: true,
      isVideoFree: true,
      streamType: STREAM_TYPE.TWITCH,
      streamPlayerType: STREAM_PLAYER_TYPE.IFRAME
    });
  });

  it('should return correct values for FAVTV stream type', () => {
    (useSportsSettings as jest.Mock).mockReturnValue({
      showPaidVideos: true,
      isShowVideo: true
    });
    (useEventFields as jest.Mock).mockReturnValue({
      broadcast: null,
      eventBroadcastUrl: null,
      sportId: 1,
      eventTv: { countries: ['US'], isFta: true },
      serviceId: MODE.IN_PLAY
    });
    (useIsBroadcastEnabledForSport as jest.Mock).mockReturnValue(false);

    const result = useVideoStreamInfo({ eventId: 123 });

    expect(result).toEqual({
      isShowVideo: true,
      isVideoFree: true,
      streamType: STREAM_TYPE.FAVTV,
      streamPlayerType: STREAM_PLAYER_TYPE.PLAYER
    });
  });

  it('should return isShowVideo as false when isLive is false', () => {
    (useSportsSettings as jest.Mock).mockReturnValue({
      showPaidVideos: true,
      isShowVideo: true
    });
    (useEventFields as jest.Mock).mockReturnValue({
      broadcast: null,
      eventBroadcastUrl: null,
      sportId: 1,
      eventTv: null,
      serviceId: 'NOT_IN_PLAY'
    });
    (useIsBroadcastEnabledForSport as jest.Mock).mockReturnValue(false);

    const result = useVideoStreamInfo({ eventId: 123 });

    expect(result).toEqual({
      isShowVideo: false,
      isVideoFree: false,
      streamType: null,
      streamPlayerType: null
    });
  });

  it('should return isShowVideo as false when settings disable video', () => {
    (useSportsSettings as jest.Mock).mockReturnValue({
      showPaidVideos: false,
      isShowVideo: false
    });
    (useEventFields as jest.Mock).mockReturnValue({
      broadcast: null,
      eventBroadcastUrl: null,
      sportId: 1,
      eventTv: null,
      serviceId: MODE.IN_PLAY
    });
    (useIsBroadcastEnabledForSport as jest.Mock).mockReturnValue(false);

    const result = useVideoStreamInfo({ eventId: 123 });

    expect(result).toEqual({
      isShowVideo: false,
      isVideoFree: false,
      streamType: null,
      streamPlayerType: null
    });
  });
});
