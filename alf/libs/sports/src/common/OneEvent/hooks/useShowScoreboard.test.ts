import { renderHook } from '@testing-library/react';
import { useSportsSettings } from '@namespace/cms';
import { EVENT_STATUS, MODE } from '../../../constants';
import { useEventFields } from '../../../store';
import { getSportRadarMatchId } from '../utils';
import { useShowScoreboard } from './useShowScoreboard';

jest.mock('@namespace/cms', () => ({
  useSportsSettings: jest.fn()
}));

jest.mock('../../../store', () => ({
  useEventFields: jest.fn()
}));

jest.mock('../utils', () => ({
  getSportRadarMatchId: jest.fn()
}));

describe('useShowScoreboard', () => {
  const defaultProps = {
    eventId: 123,
    isShowScoreboard: true,
    isShowSportRadarWidget: false
  };

  beforeEach(() => {
    (useSportsSettings as jest.Mock).mockReturnValue({});
    (useEventFields as jest.Mock).mockReturnValue({});
  });

  it('should return SportRadar data when conditions are met', () => {
    (useEventFields as jest.Mock).mockReturnValue({
      eventEnetStatUrl: 'https://sportradar.com/match/1',
      serviceId: 0,
      eventStatusType: 'live',
      scoreboard: null
    });
    (useSportsSettings as jest.Mock).mockReturnValue({
      sportRadarUrls: ['sportradar.com']
    });
    (getSportRadarMatchId as jest.Mock).mockReturnValue('sr-match-1');

    const { result } = renderHook(() =>
      useShowScoreboard({ ...defaultProps, isShowSportRadarWidget: true })
    );

    expect(result.current).toEqual({
      isShowScoreboard: true,
      isSportRadar: true,
      matchId: 'sr-match-1',
      serviceId: 0
    });
  });

  it('should return Pandascore data when conditions are met', () => {
    (useEventFields as jest.Mock).mockReturnValue({
      eventEnetStatUrl: 'https://pandascore.co/match/1',
      serviceId: 0,
      eventStatusType: 'live',
      scoreboard: null
    });
    (useSportsSettings as jest.Mock).mockReturnValue({
      pandascoreUrls: ['pandascore.co'],
      pandascoreUserName: 'user1'
    });

    const { result } = renderHook(() => useShowScoreboard(defaultProps));

    expect(result.current).toEqual({
      isShowScoreboard: true,
      isPandascore: true,
      eventEnetStatUrl: 'https://pandascore.co/match/1'
    });
  });

  it('should return isShowScoreboard: false when serviceId is IN_PLAY', () => {
    (useEventFields as jest.Mock).mockReturnValue({
      serviceId: MODE.IN_PLAY
    });

    const { result } = renderHook(() => useShowScoreboard(defaultProps));

    expect(result.current).toEqual({
      isShowScoreboard: false
    });
  });

  it('should return isShowScoreboard: false when event is finished and has scoreboard', () => {
    (useEventFields as jest.Mock).mockReturnValue({
      eventStatusType: EVENT_STATUS.FINISHED,
      scoreboard: {}
    });

    const { result } = renderHook(() => useShowScoreboard(defaultProps));

    expect(result.current).toEqual({
      isShowScoreboard: false
    });
  });

  it('should return prematch data by default', () => {
    (useEventFields as jest.Mock).mockReturnValue({
      serviceId: MODE.PRE_MATCH,
      eventStatusType: 'not_started'
    });

    const { result } = renderHook(() => useShowScoreboard(defaultProps));

    expect(result.current).toEqual({
      isShowScoreboard: true,
      isPrematch: true,
      eventStatusType: 'not_started'
    });
  });

  it('should handle missing settings gracefully', () => {
    (useEventFields as jest.Mock).mockReturnValue({
      eventEnetStatUrl: 'some-url',
      eventStatusType: 'status-type'
    });
    (useSportsSettings as jest.Mock).mockReturnValue({});

    const { result } = renderHook(() => useShowScoreboard(defaultProps));

    expect(result.current).toEqual({
      isShowScoreboard: true,
      isPrematch: true,
      eventStatusType: 'status-type'
    });
  });
});
