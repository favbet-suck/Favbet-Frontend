import { useContext } from 'react';
import { renderHook } from '@testing-library/react';
import { useSettingsStore } from '@namespace/cms';
import { CASINO_TYPE } from '../../constants';
import { useCasinoSettings } from './index';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useContext: jest.fn(),
  useMemo: jest.fn((f) => f())
}));

const gamesServicesMock = [
  {
    serviceName: 'casino',
    favoritesRequestEntityName: 'casino_games',
    lobbyRouteName: 'games',
    defaultFeed: 'casino',
    segmentedFeeds: [],
    _id: '64eeec936e290bf469230251'
  }
];
const casinoSettingsMock = {
  casino: {
    defaultFeed: 'casinoSettings_casino',
    segmentedFeeds: [],
    favoritesRequestEntityName: 'casinoSettings_casino_games',
    suggesterServiceEntityName: 'casinoSettings_casino',
    pageGeneralRouteName: 'casinoSettings_games',
    serviceName: 'casinoSettings_casino'
  }
};

const mockStoreData = (data: unknown) => {
  (useContext as jest.Mock).mockImplementation(() => [data]);
  useSettingsStore.setState(data);
};

describe('useCasinoSettings', () => {
  it('should return gamesServices settings if those exist', () => {
    mockStoreData({ gamesServices: gamesServicesMock });

    const { result } = renderHook(() => useCasinoSettings(CASINO_TYPE.CASINO));

    expect(result.current).toStrictEqual(gamesServicesMock[0]);
  });

  it('should return gamesServices settings if those exist alongside with casinoSettings', () => {
    mockStoreData({
      gamesServices: gamesServicesMock,
      otherSettings: {
        casinoSettings: casinoSettingsMock
      }
    });

    const { result } = renderHook(() => useCasinoSettings(CASINO_TYPE.CASINO));

    expect(result.current).toStrictEqual(gamesServicesMock[0]);
  });

  it('should return formatted other settings casinoSettings if no gamesServices', () => {
    const mockData = {
      gamesServices: [],
      otherSettings: {
        casinoSettings: casinoSettingsMock
      }
    };
    mockStoreData(mockData);

    const { result } = renderHook(() => useCasinoSettings(CASINO_TYPE.CASINO));

    expect(result.current).toStrictEqual({
      defaultFeed: 'casinoSettings_casino',
      segmentedFeeds: [],
      favoritesRequestEntityName: 'casinoSettings_casino_games',
      suggesterServiceEntityName: 'casinoSettings_casino',
      lobbyRouteName: 'casinoSettings_games',
      serviceName: 'casinoSettings_casino'
    });
  });

  it('should return default casinoSettings if no gamesService exist', () => {
    const defaultCasinoSettingsObject = {
      serviceName: '',
      favoritesRequestEntityName: '',
      suggesterServiceEntityName: '',
      lobbyRouteName: '',
      defaultFeed: '',
      segmentedFeeds: []
    };

    const defaultCasinoSettings = {
      casino: defaultCasinoSettingsObject
    };

    mockStoreData({
      gamesServices: [],
      otherSettings: {
        casinoSettings: defaultCasinoSettings
      }
    });

    const { result } = renderHook(() => useCasinoSettings(CASINO_TYPE.CASINO));
    expect(result.current).toStrictEqual(defaultCasinoSettingsObject);
  });
});
