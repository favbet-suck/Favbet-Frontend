import { renderHook } from '@testing-library/react';
import { useSportsSettings } from '@namespace/cms';
import { useEventFields } from '../../store';
import { useIsBroadcastEnabledForSport } from '../useIsBroadcastEnabledForSport';
import { getBroadcastProvider } from './utils/getBroadcastProvider';
import { useGetBroadcastLogProvider } from './index';
import type { BroadcastProviderPatterns } from './types';

jest.mock('@namespace/cms', () => ({
  useSportsSettings: jest.fn()
}));

jest.mock('./utils/getBroadcastProvider', () => ({
  getBroadcastProvider: jest.fn()
}));

jest.mock('../../store', () => ({
  useEventFields: jest.fn()
}));

jest.mock('../useIsBroadcastEnabledForSport', () => ({
  useIsBroadcastEnabledForSport: jest.fn()
}));

const useSportsSettingsMock = useSportsSettings as jest.Mock;
const getBroadcastProviderMock = getBroadcastProvider as jest.Mock;
const useEventFieldsMock = useEventFields as jest.Mock;
const useIsBroadcastEnabledForSportMock =
  useIsBroadcastEnabledForSport as jest.Mock;

const mockPatterns: BroadcastProviderPatterns = {
  broadcast: {
    Sportradar: ['4'],
    Infront: ['23']
  },
  eventBroadcastUrl: {
    Twitch: ['twitch'],
    YouTube: ['youtube', 'youtu.be']
  },
  eventTv: {
    FavTV: true
  }
};

describe('useGetBroadcastLogProvider', () => {
  beforeEach(() => {
    useSportsSettingsMock.mockReturnValue({
      broadcastProviderPatterns: mockPatterns
    });
    useEventFieldsMock.mockReturnValue({
      broadcast: '4:123456789',
      eventBroadcastUrl: 'https://twitch.tv/?qwe=asd',
      sportId: 1,
      eventTv: {}
    });
    useIsBroadcastEnabledForSportMock.mockReturnValue(true);
  });

  it('should return broadcast provider if data is good', () => {
    getBroadcastProviderMock.mockReturnValueOnce('provider');
    const { result } = renderHook(() =>
      useGetBroadcastLogProvider({ eventId: 1 })
    );

    expect(result.current).toEqual('provider');
  });

  it('should take patterns data from otherSettings.sports', () => {
    renderHook(() => useGetBroadcastLogProvider({ eventId: 1 }));

    expect(getBroadcastProviderMock).toHaveBeenCalledWith(
      mockPatterns,
      expect.anything()
    );
  });

  it('should check isSportBroadcastEnabled for eventBroadcastUrl', () => {
    useIsBroadcastEnabledForSportMock.mockReturnValueOnce(false);
    renderHook(() => useGetBroadcastLogProvider({ eventId: 1 }));

    expect(getBroadcastProviderMock).toHaveBeenCalledWith(expect.anything(), {
      broadcast: '4:123456789',
      eventBroadcastUrl: null,
      eventTv: {}
    });
  });

  it('should return null if all broadcast fields are empty', () => {
    useEventFieldsMock.mockReturnValueOnce({
      broadcast: null,
      eventBroadcastUrl: null,
      sportId: 1,
      eventTv: null
    });
    const { result } = renderHook(() =>
      useGetBroadcastLogProvider({ eventId: 1 })
    );

    expect(result.current).toBeNull();
  });

  it('should not call getBroadcastProvider if all broadcast fields are empty', () => {
    useEventFieldsMock.mockReturnValueOnce({
      broadcast: null,
      eventBroadcastUrl: null,
      sportId: 1,
      eventTv: null
    });
    renderHook(() => useGetBroadcastLogProvider({ eventId: 1 }));

    expect(getBroadcastProviderMock).not.toHaveBeenCalled();
  });
});
