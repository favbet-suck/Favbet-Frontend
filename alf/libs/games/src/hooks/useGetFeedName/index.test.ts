import { useContext } from 'react';
import { useComponentConfig, useOtherSettings } from '@namespace/cms';
import { useUserSegmentsIncludes } from '@namespace/segments';
import { CASINO_TYPE } from '../../constants';
import { useGetFeedName } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(),
  useMemo: jest.fn((f) => f()),
  useCallback: jest.fn((val) => val)
}));

jest.mock('@namespace/cms', () => ({
  SiteSettingsContext: 'SiteSettingsContext',
  useComponentConfig: jest.fn(() => ({})),
  useOtherSettings: jest.fn().mockReturnValue({})
}));

jest.mock('@namespace/user', () => ({
  useGetCountryId: jest.fn()
}));

jest.mock('@namespace/segments', () => ({
  useUserSegmentsIncludes: jest.fn()
}));

const casinoSettingsMock = {
  casino: {
    defaultFeed: 'casino',
    segmentedFeeds: [],
    favoritesRequestEntityName: 'casino_games',
    suggesterServiceEntityName: 'casino',
    pageGeneralRouteName: 'games',
    serviceName: 'casino'
  }
};

describe('useGetFeedName', () => {
  (useContext as jest.Mock).mockImplementation((context) => {
    if (context === 'SiteSettingsContext') {
      return [{ gamesServices: [] }];
    }
    return [];
  });

  it('should return defaultFeed if no segmented feed found', () => {
    useOtherSettings.mockReturnValueOnce({
      casinoSettings: casinoSettingsMock
    });

    const feedName = useGetFeedName(CASINO_TYPE.CASINO);

    expect(feedName).toEqual('casino');
  });

  it('should return segmented feed if segments match', () => {
    const userSegments = ['guest'];

    (useUserSegmentsIncludes as jest.Mock).mockReturnValue(
      (segments: string[]) => userSegments.includes(segments[0])
    );
    useOtherSettings.mockReturnValueOnce({
      casinoSettings: {
        casino: {
          ...casinoSettingsMock.casino,
          segmentedFeeds: [
            { userSegments: ['guest'], feedName: 'guest-casino-feed' },
            { userSegments: ['user'], feedName: 'user-casino-feed' }
          ]
        }
      }
    });

    const feedName = useGetFeedName(CASINO_TYPE.CASINO);

    expect(feedName).toEqual('guest-casino-feed');
  });

  it('defaultFeed from casinoSettings should be a higher priority than feed from component settings', () => {
    useOtherSettings.mockReturnValueOnce({
      casinoSettings: casinoSettingsMock
    });
    useComponentConfig.mockReturnValueOnce({
      defaultFeed: 'feed-from-component-config'
    });

    const feedName = useGetFeedName(CASINO_TYPE.CASINO);

    expect(feedName).toEqual('casino');
  });

  it('defaultFeed from "opts" param should be a higher priority than feed from casino casinoSettings', () => {
    useOtherSettings.mockReturnValueOnce({
      casinoSettings: casinoSettingsMock
    });
    useComponentConfig.mockReturnValueOnce({
      defaultFeed: 'feed-from-component-config'
    });

    const feedName = useGetFeedName(CASINO_TYPE.CASINO, {
      defaultFeed: 'default-feed-from-opts'
    });

    expect(feedName).toEqual('default-feed-from-opts');
  });

  it('segmented feed from "opts" param should be a higher priority than any other feed', () => {
    const userSegments = ['user'];

    (useUserSegmentsIncludes as jest.Mock).mockReturnValue(
      (segments: string[]) => userSegments.includes(segments[0])
    );
    useOtherSettings.mockReturnValueOnce({
      casinoSettings: casinoSettingsMock
    });
    useComponentConfig.mockReturnValueOnce({
      defaultFeed: 'feed-from-component-config'
    });

    const feedName = useGetFeedName(CASINO_TYPE.CASINO, {
      defaultFeed: 'default-feed-from-opts',
      segmentedFeeds: [
        { userSegments: ['guest'], feedName: 'opts-guest-casino-feed' },
        { userSegments: ['user'], feedName: 'opts-user-casino-feed' }
      ]
    });

    expect(feedName).toEqual('opts-user-casino-feed');
  });

  it('should return feed from component settings if no casinoSettings or "opts" param', () => {
    useOtherSettings.mockReturnValueOnce({
      casinoSettings: {
        casino: {
          serviceName: '',
          favoritesRequestEntityName: '',
          suggesterServiceEntityName: '',
          lobbyRouteName: '',
          defaultFeed: '',
          segmentedFeeds: []
        }
      }
    });

    useComponentConfig.mockReturnValueOnce({
      defaultFeed: 'feed-from-component-config'
    });

    const feedName = useGetFeedName(CASINO_TYPE.CASINO);

    expect(feedName).toEqual('feed-from-component-config');
  });

  it('should return undefined if no given casinoType param and no defaultFeed in component config', () => {
    useOtherSettings.mockReturnValueOnce({
      casinoSettings: {
        casino: {
          serviceName: '',
          favoritesRequestEntityName: '',
          suggesterServiceEntityName: '',
          lobbyRouteName: '',
          defaultFeed: '',
          segmentedFeeds: []
        }
      }
    });

    const feedName = useGetFeedName(null);

    expect(feedName).toEqual(undefined);
  });
});
